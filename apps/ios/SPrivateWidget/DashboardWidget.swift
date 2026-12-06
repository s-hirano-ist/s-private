import SwiftUI
import WidgetKit

private struct DashboardEntry: TimelineEntry {
    let date: Date
    let state: DashboardWidgetState
    var anniversaries: [DashboardAnniversary] = []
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
        let anniversaries = loadAnniversaries()
        if context.isPreview {
            var entry = placeholder(in: context)
            entry.anniversaries = anniversaries
            completion(entry)
        } else {
            completion(DashboardEntry(date: .now, state: loader.snapshot(), anniversaries: anniversaries))
        }
    }

    func getTimeline(in context: Context, completion: @escaping @Sendable (Timeline<DashboardEntry>) -> Void) {
        Task {
            let state = await loader.refresh()
            let now = Date.now
            let anniversaries = loadAnniversaries()
            let schedule = DashboardWidgetSchedule(
                now: now, state: state, hasAnniversaries: !anniversaries.isEmpty, calendar: DashboardAnniversary.calendar
            )
            let entries = schedule.dates.map { date in
                DashboardEntry(date: date, state: schedule.state(at: date), anniversaries: anniversaries)
            }
            let policy: TimelineReloadPolicy = schedule.reloadAfter.map { .after($0) } ?? .never
            completion(Timeline(entries: entries, policy: policy))
        }
    }

    private func loadAnniversaries() -> [DashboardAnniversary] {
        (try? DashboardAnniversaryStore().load())?.registered ?? []
    }
}

private struct DashboardView: View {
    let entry: DashboardEntry

    var body: some View {
        HStack(spacing: 12) {
            counts.frame(minWidth: 0, maxWidth: .infinity, alignment: .leading)
            Divider()
            anniversaries.frame(minWidth: 0, maxWidth: .infinity, alignment: .leading)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .containerBackground(.background, for: .widget)
        .widgetURL(URL(string: "memdex://widget/rss"))
    }

    private var counts: some View {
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
    }

    private var anniversaries: some View {
        VStack(alignment: .leading, spacing: 6) {
            if entry.anniversaries.isEmpty {
                Text("anniversary-setup")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            } else {
                ForEach(Array(entry.anniversaries.enumerated()), id: \.offset) { _, anniversary in
                    let (name, count) = anniversaryLabels(for: anniversary)
                    HStack(spacing: 4) {
                        Text(name)
                            .font(.caption)
                            .truncationMode(.middle)
                        Text(count)
                            .font(.caption.bold())
                            .monospacedDigit()
                            .minimumScaleFactor(0.75)
                            .layoutPriority(1)
                    }
                    .lineLimit(1)
                    .privacySensitive()
                    .accessibilityElement(children: .combine)
                }
            }
        }
    }

    private func anniversaryLabels(for anniversary: DashboardAnniversary) -> (LocalizedStringKey, LocalizedStringKey) {
        switch anniversary.dayCount(on: entry.date, calendar: DashboardAnniversary.calendar) {
        case .elapsed(let days):
            ("anniversary-since \(anniversary.name)",
             days == 1 ? "anniversary-one-day" : "anniversary-days \(days.formatted())")
        case .remaining(let days):
            ("anniversary-until \(anniversary.name)",
             days == 1 ? "anniversary-one-day-left" : "anniversary-days-left \(days.formatted())")
        case .ended:
            ("anniversary-ended-name \(anniversary.name)", "anniversary-ended")
        }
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
        .supportedFamilies([.systemMedium])
        .disfavoredLocations([.lockScreen, .standBy, .iPhoneWidgetsOnMac, .carPlay], for: [.systemMedium])
    }
}
