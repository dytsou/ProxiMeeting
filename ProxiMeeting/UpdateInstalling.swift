import Foundation

@objc enum UpdateInstallResult: Int {
    case installed
    case cancelled
    case failed
}

/// XPC interface of `UpdateInstaller.xpc`. The sandboxed app cannot replace itself on disk, so this unsandboxed helper does.
@objc protocol UpdateInstalling {
    func install(
        version: String,
        asAdministrator: Bool,
        prompt: String,
        reply: @escaping (UpdateInstallResult) -> Void
    )
}
