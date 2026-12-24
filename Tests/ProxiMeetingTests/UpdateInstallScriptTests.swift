import XCTest

final class UpdateInstallScriptTests: XCTestCase {
    private let fm = FileManager.default
    private var dir: URL!
    private var app: URL { dir.appendingPathComponent("Installed.app") }
    private var zip: URL { dir.appendingPathComponent("update.zip") }

    override func setUpWithError() throws {
        dir = fm.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        try makeApp(at: app, version: "1.0.0")
        let update = dir.appendingPathComponent("ProxiMeeting.app")
        try makeApp(at: update, version: "2.0.0")
        // NOSONAR: fixed system path
        XCTAssertEqual(try run("/usr/bin/ditto", "-c", "-k", "--keepParent", update.path, zip.path).status, 0)
    }

    override func tearDownWithError() throws {
        try fm.removeItem(at: dir)
    }

    func testReplacesAppWithVerifiedRelease() throws {
        XCTAssertEqual(try install(sha: sha256(zip), version: "2.0.0"), 0)
        XCTAssertEqual(try installedVersion(), "2.0.0")
    }

    func testKeepsCurrentAppWhenChecksumDiffers() throws {
        XCTAssertNotEqual(try install(sha: String(repeating: "0", count: 64), version: "2.0.0"), 0)
        XCTAssertEqual(try installedVersion(), "1.0.0")
    }

    func testKeepsCurrentAppWhenVersionDiffers() throws {
        XCTAssertNotEqual(try install(sha: sha256(zip), version: "3.0.0"), 0)
        XCTAssertEqual(try installedVersion(), "1.0.0")
    }

    private func install(sha: String, version: String) throws -> Int32 {
        let script = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("UpdateInstaller/install.sh")
        // NOSONAR: fixed system path
        return try run("/bin/sh", script.path, zip.path, sha, version, app.path).status
    }

    private func sha256(_ url: URL) throws -> String {
        // NOSONAR: fixed system path
        String(try run("/usr/bin/shasum", "-a", "256", url.path).output.prefix(64))
    }

    private func makeApp(at url: URL, version: String) throws {
        let contents = url.appendingPathComponent("Contents")
        try fm.createDirectory(at: contents, withIntermediateDirectories: true)
        try PropertyListEncoder().encode(["CFBundleShortVersionString": version])
            .write(to: contents.appendingPathComponent("Info.plist"))
    }

    private func installedVersion() throws -> String? {
        let data = try Data(contentsOf: app.appendingPathComponent("Contents/Info.plist"))
        return try PropertyListDecoder().decode([String: String].self, from: data)["CFBundleShortVersionString"]
    }

    private func run(_ executable: String, _ arguments: String...) throws -> (status: Int32, output: String) {
        let process = Process()
        let stdout = Pipe()
        process.executableURL = URL(fileURLWithPath: executable)
        process.arguments = arguments
        process.standardOutput = stdout
        process.standardError = FileHandle.nullDevice
        try process.run()
        let output = String(decoding: stdout.fileHandleForReading.readDataToEndOfFile(), as: UTF8.self)
        process.waitUntilExit()
        return (process.terminationStatus, output)
    }
}
