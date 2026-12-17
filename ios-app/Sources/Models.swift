import Foundation

enum DownloadTaskStatus: String, Codable {
    case downloading
    case savingToPhotos
    case completed
    case failed
}

struct QualityOption: Identifiable, Hashable {
    let id: String
    let labelAr: String
    let labelEn: String
    let badge: String
    let audioOnly: Bool

    static let presets: [QualityOption] = [
        QualityOption(id: "best", labelAr: "أعلى جودة متاحة (MP4)", labelEn: "Best Available (MP4)", badge: "BEST", audioOnly: false),
        QualityOption(id: "1080", labelAr: "1080p Full HD (MP4)", labelEn: "1080p Full HD (MP4)", badge: "1080p", audioOnly: false),
        QualityOption(id: "720", labelAr: "720p HD (MP4)", labelEn: "720p HD (MP4)", badge: "720p", audioOnly: false),
        QualityOption(id: "480", labelAr: "480p SD (MP4)", labelEn: "480p SD (MP4)", badge: "480p", audioOnly: false),
        QualityOption(id: "mp3", labelAr: "صوت فقط (MP3)", labelEn: "Audio Only (MP3)", badge: "MP3", audioOnly: true)
    ]
}

struct VideoPreviewInfo {
    let originalUrl: String
    let title: String
    let platform: String
    let uploader: String
    let thumbnailUrl: String
    let durationSeconds: Int
    let isDirectFile: Bool
}

struct DownloadRecord: Identifiable, Codable {
    let id: UUID
    let url: String
    var title: String
    let platform: String
    let qualityBadge: String
    let audioOnly: Bool
    var progress: Double
    var status: DownloadTaskStatus
    var localFileName: String?
    var savedToPhotos: Bool
    var errorMessage: String?
    let createdAt: Date
}

enum UrlHelper {
    static func extractUrl(from raw: String?) -> String? {
        guard let raw = raw, !raw.isEmpty else { return nil }
        guard let detector = try? NSDataDetector(types: NSTextCheckingResult.CheckingType.link.rawValue) else { return nil }
        let range = NSRange(raw.startIndex..., in: raw)
        if let match = detector.firstMatch(in: raw, options: [], range: range),
           let url = match.url,
           let scheme = url.scheme?.lowercased(),
           scheme == "http" || scheme == "https" {
            return url.absoluteString
        }
        return nil
    }

    static func detectPlatform(_ url: String) -> String {
        let u = url.lowercased()
        if u.contains("youtube.com") || u.contains("youtu.be") { return "YouTube" }
        if u.contains("tiktok.com") { return "TikTok" }
        if u.contains("facebook.com") || u.contains("fb.watch") { return "Facebook" }
        if u.contains("instagram.com") { return "Instagram" }
        if u.contains("x.com") || u.contains("twitter.com") { return "X (Twitter)" }
        if u.contains("reddit.com") || u.contains("redd.it") { return "Reddit" }
        if u.contains("pinterest.com") || u.contains("pin.it") { return "Pinterest" }
        if u.contains("vimeo.com") { return "Vimeo" }
        if u.contains("soundcloud.com") { return "SoundCloud" }
        if isDirectMedia(u) { return "Direct File" }
        return "Social Media"
    }

    static func isDirectMedia(_ url: String) -> Bool {
        let clean = url.components(separatedBy: "?").first?.lowercased() ?? ""
        let exts = [".mp4", ".mov", ".m4v", ".webm", ".mp3", ".m4a", ".wav", ".pdf", ".zip"]
        return exts.contains { clean.hasSuffix($0) }
    }
}
