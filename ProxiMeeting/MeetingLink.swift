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
        return lower.contains("webex.com/") && lower.contains("/j.php?mtid=")
    }
}
