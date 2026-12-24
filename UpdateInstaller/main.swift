import Foundation
import OSLog

private struct GitHubRelease: Decodable {
    struct Asset: Decodable {
        let name: String
        let digest: String?
        let browserDownloadUrl: URL
    }

    let assets: [Asset]
}

private struct InstallError: LocalizedError {
    let errorDescription: String?
}

/// Installs official releases over the app that contains this service. Callers choose only the version.
/// Tool paths are fixed on purpose: a configurable path could run another program as administrator.
private final class UpdateInstaller: NSObject, UpdateInstalling, NSXPCListenerDelegate {
    private let log = Logger(subsystem: "com.proximeeting.app", category: "UpdateInstaller")

    func listener(_: NSXPCListener, shouldAcceptNewConnection connection: NSXPCConnection) -> Bool {
        connection.exportedInterface = NSXPCInterface(with: UpdateInstalling.self)
        connection.exportedObject = self
        connection.resume()
        return true
    }

    func install(
        version: String,
        asAdministrator: Bool,
        prompt: String,
        reply: @escaping (UpdateInstallResult) -> Void
    ) {
        Task {
            do {
                reply(try await install(version: version, adminPrompt: asAdministrator ? prompt : nil))
            } catch {
                log.error("Update to \(version, privacy: .public) failed: \(error.localizedDescription, privacy: .public)")
                reply(.failed)
            }
        }
    }

    private func install(version: String, adminPrompt: String?) async throws -> UpdateInstallResult {
        // ProxiMeeting.app/Contents/XPCServices/UpdateInstaller.xpc
        let app = Bundle.main.bundleURL
            .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        if let brew = Self.brewManaging(app) {
            do {
                try upgrade(app, to: version, with: brew)
                return .installed
            } catch where adminPrompt != nil {
                log.error("brew failed, installing directly: \(error.localizedDescription, privacy: .public)")
            }
        }
        return try await installRelease(version, over: app, adminPrompt: adminPrompt)
    }

    /// The brew whose Caskroom links to `app`, or nil when Homebrew did not install this copy.
    private static func brewManaging(_ app: URL) -> String? {
        let fm = FileManager.default
        // NOSONAR: fixed system path
        return ["/opt/homebrew", "/usr/local"].first { prefix in
            let cask = "\(prefix)/Caskroom/proximeeting"
            let versions = (try? fm.contentsOfDirectory(atPath: cask)) ?? []
            return versions.contains {
                (try? fm.destinationOfSymbolicLink(atPath: "\(cask)/\($0)/ProxiMeeting.app")) == app.path
            }
        }.map { "\($0)/bin/brew" }
    }

    private func upgrade(_ app: URL, to version: String, with brew: String) throws {
        _ = try run(brew, ["update"])
        // Quitting the app would also kill this service, and brew with it, halfway through the upgrade.
        _ = try run(brew, ["upgrade", "--cask", "--no-quit", "dytsou/proximeeting/proximeeting"])
        // brew also succeeds when the tap does not have the new version yet.
        let plist = NSDictionary(contentsOf: app.appendingPathComponent("Contents/Info.plist"))
        guard plist?["CFBundleShortVersionString"] as? String == version else {
            throw InstallError(errorDescription: "brew did not install \(version)")
        }
        // brew verified the SHA-256, but it quarantines ad-hoc signed upgrades and Gatekeeper then blocks the relaunch.
        // shortcut: skips Gatekeeper, remove once releases are signed with a Developer ID and notarized.
        // NOSONAR: fixed system path
        _ = try run("/usr/bin/xattr", ["-dr", "com.apple.quarantine", app.path])
    }

    private func installRelease(_ version: String, over app: URL, adminPrompt: String?) async throws -> UpdateInstallResult {
        guard version.range(of: #"^\d+(\.\d+)*\z"#, options: .regularExpression) != nil,
              let releaseURL = URL(string: "https://api.github.com/repos/dytsou/ProxiMeeting/releases/tags/v\(version)"),
              let script = Bundle.main.url(forResource: "install", withExtension: "sh")
        else { throw InstallError(errorDescription: "Invalid version or missing install.sh") }

        let (data, _) = try await URLSession.shared.data(from: releaseURL)
        let decoder = JSONDecoder()
        decoder.keyDecodingStrategy = .convertFromSnakeCase
        let release = try decoder.decode(GitHubRelease.self, from: data)
        guard let asset = release.assets.first(where: { $0.name == "ProxiMeeting.zip" }),
              let digest = asset.digest, digest.hasPrefix("sha256:")
        else { throw InstallError(errorDescription: "Release has no ProxiMeeting.zip with a SHA-256 digest") }

        let (zip, _) = try await URLSession.shared.download(from: asset.browserDownloadUrl)
        defer { try? FileManager.default.removeItem(at: zip) }

        let command = [
            "-c", try String(contentsOf: script, encoding: .utf8), "install.sh",
            zip.path, String(digest.dropFirst("sha256:".count)), version, app.path,
        ]
        guard let adminPrompt else {
            // NOSONAR: fixed system path
            return try run("/bin/sh", command)
        }
        // NOSONAR: fixed system path
        return try run("/usr/bin/osascript", ["-e", Self.adminScript, adminPrompt] + command)
    }

    /// argv: the password prompt, then the arguments for `/bin/sh`.
    private static let adminScript = """
        on run argv
            set cmd to "/bin/sh"
            repeat with arg in rest of argv
                set cmd to cmd & " " & quoted form of (contents of arg)
            end repeat
            do shell script cmd with prompt (item 1 of argv) with administrator privileges
        end run
        """

    private func run(_ executable: String, _ arguments: [String]) throws -> UpdateInstallResult {
        let process = Process()
        let stderr = Pipe()
        process.executableURL = URL(fileURLWithPath: executable)
        process.arguments = arguments
        process.standardError = stderr
        try process.run()
        let message = String(decoding: stderr.fileHandleForReading.readDataToEndOfFile(), as: UTF8.self)
        process.waitUntilExit()

        if process.terminationStatus == 0 { return .installed }
        // AppleScript's userCanceledErr: the password dialog was dismissed.
        if message.contains("(-128)") { return .cancelled }
        throw InstallError(errorDescription: "Exit \(process.terminationStatus): \(message)")
    }
}

private let installer = UpdateInstaller()
private let listener = NSXPCListener.service()
listener.delegate = installer
listener.resume()
