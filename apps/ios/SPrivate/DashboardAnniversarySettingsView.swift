import SwiftUI
import WidgetKit

struct DashboardAnniversarySettingsView: View {
    private let store = DashboardAnniversaryStore()
    @State private var anniversaries: DashboardAnniversaries?
    @State private var loadFailed = false

    var body: some View {
        List {
            if let anniversaries {
                ForEach(DashboardAnniversaries.Slot.allCases) { slot in
                    let title = Text("記念日 \(slot.rawValue)")
                    NavigationLink {
                        DashboardAnniversaryEditor(title: title, anniversary: anniversaries[slot]) { anniversary in
                            var updated = anniversaries
                            updated[slot] = anniversary
                            try store.save(updated)
                            self.anniversaries = updated
                            WidgetCenter.shared.reloadTimelines(ofKind: DashboardWidgetLoader.kind)
                        }
                    } label: {
                        LabeledContent {
                            if let anniversary = anniversaries[slot] {
                                Text(anniversary.name).lineLimit(1)
                            } else {
                                Text("未登録")
                            }
                        } label: {
                            title
                        }
                    }
                    .accessibilityIdentifier("widget-anniversary-\(slot.rawValue)")
                }
            } else if loadFailed {
                Text("記念日を読み込めませんでした。")
                Button("再読み込み", action: load)
            }
        }
        .navigationTitle("ウィジェットの記念日")
        .navigationBarTitleDisplayMode(.inline)
        .task { load() }
    }

    private func load() {
        do {
            anniversaries = try store.load()
            loadFailed = false
        } catch {
            loadFailed = true
        }
    }
}

private struct DashboardAnniversaryEditor: View {
    let title: Text
    let anniversary: DashboardAnniversary?
    let save: (DashboardAnniversary?) throws -> Void

    @Environment(\.dismiss) private var dismiss
    @State private var name: String
    @State private var mode: DashboardAnniversary.Mode
    @State private var date: Date
    @State private var saveFailed = false

    init(title: Text, anniversary: DashboardAnniversary?, save: @escaping (DashboardAnniversary?) throws -> Void) {
        self.title = title
        self.anniversary = anniversary
        self.save = save
        _name = State(initialValue: anniversary?.name ?? "")
        _mode = State(initialValue: anniversary?.mode ?? .countUp)
        _date = State(initialValue: anniversary?.referenceDate(in: DashboardAnniversary.calendar) ?? .now)
    }

    var body: some View {
        let now = Date.now
        let calendar = DashboardAnniversary.calendar
        let today = calendar.startOfDay(for: now)
        let draft = DashboardAnniversary(name: name, date: date, mode: mode, now: now, calendar: calendar)
        Form {
            Section {
                TextField("記念日の名前", text: $name)
                Picker("カウント方法", selection: $mode) {
                    Text("カウントアップ").tag(DashboardAnniversary.Mode.countUp)
                    Text("カウントダウン").tag(DashboardAnniversary.Mode.countDown)
                }
                .pickerStyle(.segmented)
                .onChange(of: mode) { _, mode in
                    if !mode.allows(date: date, today: today, calendar: calendar) {
                        date = today
                    }
                }
                switch mode {
                case .countUp:
                    DatePicker("開始日", selection: $date, in: ...max(now, date), displayedComponents: .date)
                case .countDown:
                    if date < today {
                        LabeledContent {
                            Text(date, style: .date)
                        } label: {
                            Text("予定日")
                        }
                        Button("予定日を変更") { date = today }
                    } else {
                        DatePicker("予定日", selection: $date, in: today..., displayedComponents: .date)
                    }
                }
            }
            .environment(\.calendar, calendar)
            if anniversary != nil {
                Button("削除", role: .destructive) { persist(nil) }
            }
            if saveFailed {
                Text("記念日の変更を保存できませんでした。")
                    .foregroundStyle(AppColors.destructive)
            }
        }
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .confirmationAction) {
                Button("保存") {
                    if let draft { persist(draft) }
                }
                .disabled(draft == nil)
            }
        }
    }

    private func persist(_ anniversary: DashboardAnniversary?) {
        do {
            try save(anniversary)
            dismiss()
        } catch {
            saveFailed = true
        }
    }
}
