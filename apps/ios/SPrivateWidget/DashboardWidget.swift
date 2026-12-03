import SwiftUI
import WidgetKit

private struct DashboardEntry: TimelineEntry {
    let date: Date
    let state: DashboardWidgetState
}

private struct DashboardProvider: TimelineProvider {
    private let loader = DashboardWidgetLoader(store: DashboardWidgetStore())

    func placeholder(in context: Context) -> DashboardEntry {
        DashboardEntry(date: .now, state: .counts(
            DashboardWidgetCounts(unreadRssCount: 12, unexportedArticleCount: 3, fetchedAt: .now),
            expiresAt: .distantFuture
        ))
    }

    func getSnapshot(in context: Context, completion: @escaping @Sendable (DashboardEntry) -> Void) {
        completion(context.isPreview ? placeholder(in: context) : DashboardEntry(date: .now, state: loader.snapshot()))
    }

    func getTimeline(in context: Context, completion: @escaping @Sendable (Timeline<DashboardEntry>) -> Void) {
        Task {
            let state = await loader.refresh()
            let now = Date.now
            var entries = [DashboardEntry(date: now, state: state)]
            if case .counts(_, let expiresAt) = state {
                entries.append(DashboardEntry(date: expiresAt, state: .setup))
            }
            let policy: TimelineReloadPolicy = state == .setup ? .never : .after(now.addingTimeInterval(30 * 60))
            completion(Timeline(entries: entries, policy: policy))
        }
    }
}

private struct DashboardView: View {
    let entry: DashboardEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 7) {
            switch entry.state {
            case .counts(let counts, _):
                metric("unread-rss", count: counts.unreadRssCount)
                metric("unexported-articles", count: counts.unexportedArticleCount)
                Text(counts.fetchedAt.formatted(.dateTime.month(.abbreviated).day().hour().minute()))
                    .font(.caption2)
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                    .accessibilityLabel(Text("last-updated \(counts.fetchedAt)"))
            case .setup:
                Text("open-app")
                    .font(.subheadline)
            case .unavailable:
                Text("counts-unavailable")
                    .font(.subheadline)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .containerBackground(.background, for: .widget)
        .widgetURL(URL(string: "memdex://widget/rss"))
    }

    private func metric(_ title: LocalizedStringKey, count: Int) -> some View {
        VStack(alignment: .leading, spacing: 1) {
            Text(title)
                .font(.caption)
                .foregroundStyle(.secondary)
                .lineLimit(1)
                .minimumScaleFactor(0.75)
            Text(count.formatted())
                .font(.title2.bold())
                .monospacedDigit()
                .lineLimit(1)
                .minimumScaleFactor(0.6)
                .widgetAccentable()
        }
        .privacySensitive()
        .accessibilityElement(children: .combine)
    }
}

@main
struct DashboardWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: DashboardWidgetLoader.kind, provider: DashboardProvider()) { entry in
            DashboardView(entry: entry)
        }
        .configurationDisplayName("widget-name")
        .description("widget-description")
        .supportedFamilies([.systemSmall])
        .disfavoredLocations([.lockScreen, .standBy, .iPhoneWidgetsOnMac, .carPlay], for: [.systemSmall])
    }
}
