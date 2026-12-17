import Foundation
import Photos
import SwiftUI
import UIKit

@MainActor
final class DownloadManager: NSObject, ObservableObject {
    @Published var urlInput: String = ""
    @Published var clipboardCandidate: String? = nil
    @Published var preview: VideoPreviewInfo? = nil
    @Published var selectedQualityId: String = "best"
    @Published var isInspecting: Bool = false
    @Published var statusMessage: String? = nil
    @Published var records: [DownloadRecord] = []
    @Published var selectedTab: Int = 0

    @AppStorage("asi_lang") var language: String = "ar"
    @AppStorage("asi_dark") var darkMode: Bool = true
    @AppStorage("asi_api_url") var apiEndpoint: String = "https://asi-downloader-ios.vercel.app"
    @AppStorage("asi_api_mode") var apiMode: String = "vercel"
    @AppStorage("asi_save_photos") var autoSaveToPhotos: Bool = true

    private var lastIgnoredClipboard: String?

    var isRtl: Bool { language == "ar" }

    override init() {
        super.init()
        loadHistory()
    }

    func checkClipboard() {
        guard UIPasteboard.general.hasStrings, let str = UIPasteboard.general.string else { return }
        guard let url = UrlHelper.extractUrl(from: str) else { return }
        if url == lastIgnoredClipboard || url == urlInput.trimmingCharacters(in: .whitespacesAndNewlines) { return }
        clipboardCandidate = url
    }

    func acceptClipboard() {
        guard let url = clipboardCandidate else { return }
        lastIgnoredClipboard = url
        clipboardCandidate = nil
        urlInput = url
        selectedTab = 0
        Task { await inspectVideo() }
    }

    func dismissClipboard() {
        lastIgnoredClipboard = clipboardCandidate
        clipboardCandidate = nil
    }

    func receiveExternalUrl(_ raw: String) {
        guard let url = UrlHelper.extractUrl(from: raw) else { return }
        lastIgnoredClipboard = url
        clipboardCandidate = nil
        urlInput = url
        selectedTab = 0
        Task { await inspectVideo() }
    }

    func inspectVideo() async {
        guard let url = UrlHelper.extractUrl(from: urlInput) else {
            statusMessage = isRtl ? "يرجى إدخال رابط صحيح" : "Please enter a valid http/https link"
            return
        }
        urlInput = url
        let platform = UrlHelper.detectPlatform(url)
        statusMessage = nil

        if UrlHelper.isDirectMedia(url) {
            preview = VideoPreviewInfo(
                originalUrl: url,
                title: URL(string: url)?.lastPathComponent ?? "ASI_Media.mp4",
                platform: "Direct File",
                uploader: "",
                thumbnailUrl: "",
                durationSeconds: 0,
                isDirectFile: true
            )
            return
        }

        if apiEndpoint.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            // Built-in zero-setup TikTok extractor right on iPhone!
            if platform == "TikTok",
               let encoded = url.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
               let tikUrl = URL(string: "https://www.tikwm.com/api/?url=\(encoded)&hd=1") {
                isInspecting = true
                defer { isInspecting = false }
                if let (data, _) = try? await URLSession.shared.data(from: tikUrl),
                   let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                   let d = json["data"] as? [String: Any] {
                    preview = VideoPreviewInfo(
                        originalUrl: url,
                        title: (d["title"] as? String) ?? "TikTok Video",
                        platform: "TikTok",
                        uploader: ((d["author"] as? [String: Any])?["nickname"] as? String) ?? "",
                        thumbnailUrl: (d["cover"] as? String) ?? "",
                        durationSeconds: (d["duration"] as? Int) ?? 0,
                        isDirectFile: false
                    )
                    return
                }
            }

            preview = VideoPreviewInfo(
                originalUrl: url,
                title: "\(platform) Video",
                platform: platform,
                uploader: "",
                thumbnailUrl: "",
                durationSeconds: 0,
                isDirectFile: false
            )
            return
        }

        isInspecting = true
        defer { isInspecting = false }

        let base = apiEndpoint.trimmingCharacters(in: CharacterSet(charactersIn: "/ "))
        if apiMode == "asi-ytdlp",
           let encoded = url.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
           let infoUrl = URL(string: "\(base)/api/info?url=\(encoded)") {
            do {
                let (data, _) = try await URLSession.shared.data(from: infoUrl)
                if let json = try JSONSerialization.jsonObject(with: data) as? [String: Any] {
                    preview = VideoPreviewInfo(
                        originalUrl: url,
                        title: (json["title"] as? String) ?? "\(platform) Video",
                        platform: (json["platform"] as? String) ?? platform,
                        uploader: (json["uploader"] as? String) ?? "",
                        thumbnailUrl: (json["thumbnail"] as? String) ?? "",
                        durationSeconds: (json["duration"] as? Int) ?? 0,
                        isDirectFile: false
                    )
                    return
                }
            } catch {
                statusMessage = error.localizedDescription
            }
        }

        preview = VideoPreviewInfo(
            originalUrl: url,
            title: "\(platform) Video",
            platform: platform,
            uploader: "",
            thumbnailUrl: "",
            durationSeconds: 0,
            isDirectFile: false
        )
    }

    func startDownload() async {
        guard let meta = preview else { return }
        let quality = QualityOption.presets.first { $0.id == selectedQualityId } ?? QualityOption.presets[0]

        let recordId = UUID()
        let record = DownloadRecord(
            id: recordId,
            url: meta.originalUrl,
            title: meta.title,
            platform: meta.platform,
            qualityBadge: meta.isDirectFile ? "DIRECT" : quality.badge,
            audioOnly: quality.audioOnly,
            progress: 0.05,
            status: .downloading,
            localFileName: nil,
            savedToPhotos: false,
            errorMessage: nil,
            createdAt: Date()
        )
        records.insert(record, at: 0)
        selectedTab = 1
        saveHistory()

        do {
            let downloadUrl = try await resolveDownloadUrl(meta: meta, quality: quality)
            let (tempLocalUrl, response) = try await URLSession.shared.download(from: downloadUrl)

            let ext = quality.audioOnly ? "mp3" : (response.suggestedFilename?.components(separatedBy: ".").last ?? "mp4")
            let safeName = meta.title
                .replacingOccurrences(of: "/", with: "_")
                .replacingOccurrences(of: ":", with: "_")
                .prefix(80)
            let finalFileName = "\(safeName)_\(Int(Date().timeIntervalSince1970 % 10000)).\(ext)"

            let docsDir = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
            let destUrl = docsDir.appendingPathComponent(finalFileName)
            if FileManager.default.fileExists(atPath: destUrl.path) {
                try FileManager.default.removeItem(at: destUrl)
            }
            try FileManager.default.moveItem(at: tempLocalUrl, to: destUrl)

            var savedPhotos = false
            if autoSaveToPhotos && !quality.audioOnly {
                updateRecord(recordId) { $0.status = .savingToPhotos; $0.progress = 0.92 }
                savedPhotos = await saveVideoToPhotosLibrary(fileUrl: destUrl)
            }

            updateRecord(recordId) {
                $0.status = .completed
                $0.progress = 1.0
                $0.localFileName = finalFileName
                $0.savedToPhotos = savedPhotos
            }
            saveHistory()
        } catch {
            updateRecord(recordId) {
                $0.status = .failed
                $0.errorMessage = error.localizedDescription
            }
            saveHistory()
        }
    }

    private func resolveDownloadUrl(meta: VideoPreviewInfo, quality: QualityOption) async throws -> URL {
        if meta.isDirectFile, let direct = URL(string: meta.originalUrl) {
            return direct
        }

        let base = apiEndpoint.trimmingCharacters(in: CharacterSet(charactersIn: "/ "))
        if base.isEmpty {
            // Zero-setup built-in TikTok direct extraction
            if meta.platform == "TikTok",
               let encoded = meta.originalUrl.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
               let tikApi = URL(string: "https://www.tikwm.com/api/?url=\(encoded)&hd=1") {
                let (data, _) = try await URLSession.shared.data(from: tikApi)
                if let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
                   let d = json["data"] as? [String: Any] {
                    let chosenStr = quality.audioOnly
                        ? (d["music"] as? String)
                        : ((d["hdplay"] as? String) ?? (d["play"] as? String))
                    if let s = chosenStr, let direct = URL(string: s) {
                        return direct
                    }
                }
            }

            throw NSError(domain: "ASI", code: 1, userInfo: [
                NSLocalizedDescriptionKey: isRtl
                    ? "لتحميل هذه المنصة أضف رابط خادم yt-dlp المجاني في الإعدادات (تيك توك يعمل تلقائياً)"
                    : "Add your free yt-dlp backend URL in Settings for this platform (TikTok works automatically)."
            ])
        }

        if apiMode == "asi-ytdlp" {
            let encoded = meta.originalUrl.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? ""
            guard let url = URL(string: "\(base)/api/download?url=\(encoded)&quality=\(quality.id)") else {
                throw URLError(.badURL)
            }
            return url
        } else {
            guard let endpoint = URL(string: "\(base)/") else { throw URLError(.badURL) }
            var req = URLRequest(url: endpoint)
            req.httpMethod = "POST"
            req.setValue("application/json", forHTTPHeaderField: "Content-Type")
            req.setValue("application/json", forHTTPHeaderField: "Accept")
            let body: [String: Any] = [
                "url": meta.originalUrl,
                "videoQuality": quality.id == "best" ? "max" : quality.id,
                "downloadMode": quality.audioOnly ? "audio" : "auto",
                "audioFormat": "mp3"
            ]
            req.httpBody = try JSONSerialization.data(withJSONObject: body)
            let (data, _) = try await URLSession.shared.data(for: req)
            if let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
               let urlStr = json["url"] as? String,
               let parsed = URL(string: urlStr) {
                return parsed
            }
            throw NSError(domain: "ASI", code: 2, userInfo: [NSLocalizedDescriptionKey: "Failed to resolve video stream URL"])
        }
    }

    private func saveVideoToPhotosLibrary(fileUrl: URL) async -> Bool {
        let status = await PHPhotoLibrary.requestAuthorization(for: .addOnly)
        guard status == .authorized || status == .limited else { return false }
        return await withCheckedContinuation { cont in
            PHPhotoLibrary.shared().performChanges({
                PHAssetChangeRequest.creationRequestForAssetFromVideo(atFileURL: fileUrl)
            }) { success, _ in
                cont.resume(returning: success)
            }
        }
    }

    func localFileUrl(for record: DownloadRecord) -> URL? {
        guard let name = record.localFileName else { return nil }
        let docsDir = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let url = docsDir.appendingPathComponent(name)
        return FileManager.default.fileExists(atPath: url.path) ? url : nil
    }

    func deleteRecord(_ record: DownloadRecord) {
        if let fileUrl = localFileUrl(for: record) {
            try? FileManager.default.removeItem(at: fileUrl)
        }
        records.removeAll { $0.id == record.id }
        saveHistory()
    }

    private func updateRecord(_ id: UUID, _ mutate: (inout DownloadRecord) -> Void) {
        if let idx = records.firstIndex(where: { $0.id == id }) {
            mutate(&records[idx])
        }
    }

    private func saveHistory() {
        if let data = try? JSONEncoder().encode(records) {
            UserDefaults.standard.set(data, forKey: "asi_ios_records_v1")
        }
    }

    private func loadHistory() {
        if let data = UserDefaults.standard.data(forKey: "asi_ios_records_v1"),
           let decoded = try? JSONDecoder().decode([DownloadRecord].self, from: data) {
            records = decoded
        }
    }
}
