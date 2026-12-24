import Foundation

/// Recognizes video-meeting join links. Foundation-only, part of `ProxiMeetingCore`.
public enum MeetingLink {
    private static let patterns = [
        "zoom.us/j/",
        "zoom.us/my/",
        "zoom.us/w/",
        "zoomgov.com/j/",
        "zoomgov.com/my/",
        "zoomgov.com/w/",
        "meet.google.com/",
        "teams.microsoft.com/l/meetup-join",
        "teams.microsoft.com/meet/",
        "teams.live.com/meet/",
        "webex.com/meet/",
        "webex.com/join/",
        "whereby.com/",
    ]

    /// Whether a URL string (or free text) contains a join link. Case-insensitive.
    public static func isPresent(in text: String) -> Bool {
        let lower = text.lowercased()
        if patterns.contains(where: { lower.contains($0) }) { return true }
        // Scheduled Webex meetings put the site name in between: acme.webex.com/acme/j.php?MTID=…
        return lower.contains("webex.com/") && lower.contains("j.php?mtid=")
    }

    /// The URL that opens an `https` link directly in the Zoom or Teams app, or `nil` when there is no such form.
    public static func appURL(for url: URL) -> URL? {
        guard url.scheme?.lowercased() == "https",
              let host = url.host?.lowercased(),
              var components = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return nil }

        if ["teams.microsoft.com", "teams.live.com"].contains(host) {
            components.scheme = "msteams"
            return components.url
        }

        // Personal (/my/) and webinar (/w/) links carry no plain meeting number, so Zoom's web page resolves them.
        let path = url.pathComponents
        guard ["zoom.us", "zoomgov.com"].contains(where: { host == $0 || host.hasSuffix("." + $0) }),
              path.count >= 3, path[1] == "j" else { return nil }
        components.scheme = "zoommtg"
        components.path = ""
        components.queryItems = [
            URLQueryItem(name: "action", value: "join"),
            URLQueryItem(name: "confno", value: path[2]),
        ] + (components.queryItems ?? [])
        components.fragment = nil
        return components.url?.appendingPathComponent("join")
    }
}
