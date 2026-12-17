import UIKit
import UniformTypeIdentifiers

/// Native iOS Share Sheet Extension: receives shared links from TikTok, YouTube, Instagram, Facebook, X, etc.
/// and launches the main ASI Downloader app via custom URL scheme `asidl://download?url=...`.
final class ShareViewController: UIViewController {
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        extractSharedLink { [weak self] sharedUrl in
            guard let self = self else { return }
            if let sharedUrl = sharedUrl,
               let encoded = sharedUrl.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
               let appUrl = URL(string: "asidl://download?url=\(encoded)") {
                self.openMainApp(url: appUrl)
            }
            self.extensionContext?.completeRequest(returningItems: nil, completionHandler: nil)
        }
    }

    private func extractSharedLink(completion: @escaping (String?) -> Void) {
        guard let items = extensionContext?.inputItems as? [NSExtensionItem] else {
            completion(nil); return
        }
        for item in items {
            guard let attachments = item.attachments else { continue }
            for provider in attachments {
                if provider.hasItemConformingToTypeIdentifier(UTType.url.identifier) {
                    provider.loadItem(forTypeIdentifier: UTType.url.identifier, options: nil) { data, _ in
                        DispatchQueue.main.async {
                            if let url = data as? URL { completion(url.absoluteString) }
                            else { completion(nil) }
                        }
                    }
                    return
                }
                if provider.hasItemConformingToTypeIdentifier(UTType.plainText.identifier) {
                    provider.loadItem(forTypeIdentifier: UTType.plainText.identifier, options: nil) { data, _ in
                        DispatchQueue.main.async {
                            completion(data as? String)
                        }
                    }
                    return
                }
            }
        }
        completion(nil)
    }

    private func openMainApp(url: URL) {
        var responder: UIResponder? = self
        while responder != nil {
            if let app = responder as? UIApplication {
                app.open(url, options: [:], completionHandler: nil)
                return
            }
            responder = responder?.next
        }
    }
}
