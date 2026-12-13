import XCTest

final class SPrivateUITests: XCTestCase {
    override func setUpWithError() throws {
        continueAfterFailure = false
    }

    @MainActor
    func testExportedContentOffersDeleteConfirmationInAllDomains() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-deletion-fixtures", "-AppleLanguages", "(ja)"]
        app.launch()
        for (index, domain) in ["articles", "notes", "images", "books"].enumerated() {
            if index == 0 { app.switchReadingMode() }
            else { app.tabBars.buttons.element(boundBy: index).tap() }
            let identifier = index < 2 ? "domain-record-exported-\(domain)" : "media-cell-exported-\(domain)"
            let row = app.descendants(matching: .any)[identifier]
            XCTAssertTrue(row.waitForExistence(timeout: 5))
            let deletionSurface: XCUIElement
            if domain == "articles" {
                app.openArticleDeleteConfirmation(for: row)
                deletionSurface = row
            } else {
                row.tap()
                deletionSurface = app.descendants(matching: .any)[domain == "images" ? "image-gallery" : "record-detail-\(domain)"].firstMatch
                XCTAssertTrue(deletionSurface.waitForExistence(timeout: 5))
                app.buttons[domain == "images" ? "gallery-delete" : "record-delete-button"].tap()
            }
            let confirmation = app.staticTexts["この項目を削除しますか？"]
            XCTAssertTrue(confirmation.waitForExistence(timeout: 5))
            if app.buttons["キャンセル"].exists {
                app.buttons["キャンセル"].tap()
            } else {
                // iOS 27 popovers can omit Cancel; target their native dismissal region.
                let dismissRegion = app.otherElements["PopoverDismissRegion"]
                XCTAssertTrue(dismissRegion.waitForExistence(timeout: 5))
                dismissRegion.tap()
            }
            XCTAssertTrue(confirmation.waitForNonExistence(timeout: 5))
            XCTAssertTrue(deletionSurface.exists)
            let screenshot = XCTAttachment(screenshot: app.screenshot())
            screenshot.name = "exported-\(domain)-delete"
            screenshot.lifetime = .keepAlways
            add(screenshot)
            if domain == "images" { app.buttons["閉じる"].tap() }
            else if domain != "articles" { app.navigationBars.buttons.firstMatch.tap() }
        }
    }

    @MainActor
    func testDomainTabsFollowSystemLanguage() throws {
        for (language, expectedTab) in [("ja", "記事"), ("en", "Articles")] {
            let app = XCUIApplication()
            app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-AppleLanguages", "(\(language))"]
            app.launch()
            XCTAssertTrue(app.tabBars.buttons[expectedTab].waitForExistence(timeout: 5))
            app.terminate()
        }
    }

    @MainActor
    func testArticleCategoryRequiresAValidName() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-AppleLanguages", "(ja)"]
        app.launch()
        app.switchReadingMode()
        app.buttons["create-button"].tap()

        let title = app.textFields["create-title-field"]
        XCTAssertTrue(title.waitForExistence(timeout: 5))
        app.enterText("Example", into: title)
        let url = app.textFields["URL"]
        app.enterText("https://example.com", into: url)

        let category = app.textFields["category-name-field"]
        XCTAssertTrue(category.exists)
        app.enterText(String(repeating: "a", count: 17), into: category)
        XCTAssertFalse(app.buttons["save-button"].isEnabled)
        XCTAssertTrue(app.staticTexts["カテゴリ名は1〜16文字で入力してください"].exists)
        category.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: 17) + "Tech")
        XCTAssertTrue(app.buttons["save-button"].isEnabled)
    }

    @MainActor
    func testCacheClearRequiresConfirmation() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-AppleLanguages", "(ja)"]
        app.launch()
        app.buttons["settings-link"].tap()
        let clear = app.buttons["キャッシュを削除"]
        XCTAssertTrue(clear.waitForExistence(timeout: 5))
        clear.tap()
        XCTAssertTrue(app.staticTexts["キャッシュを削除しますか？"].waitForExistence(timeout: 5))
        app.buttons["キャンセル"].tap()
        XCTAssertTrue(app.descendants(matching: .any)["settings-view"].exists)
    }

    @MainActor
    func testAuthenticationEntryIsVisible() throws {
        let app = XCUIApplication()
        app.launchArguments.append("-ui-testing-signed-out")
        app.launch()

        let unconfiguredMessage = app.staticTexts["auth0-unconfigured-message"]
        if !unconfiguredMessage.waitForExistence(timeout: 1) {
            let loginButton = app.buttons["auth0-login-button"]
            XCTAssertTrue(loginButton.waitForExistence(timeout: 5))
            XCTAssertTrue(loginButton.isHittable)
            XCTAssertGreaterThanOrEqual(loginButton.frame.height, 52)
        }
        XCTAssertTrue(app.navigationBars["Memdex"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testDomainTabsOfferHeaderActionsAndSearch() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures"]
        app.launch()

        let tabBar = app.tabBars.firstMatch
        XCTAssertTrue(tabBar.waitForExistence(timeout: 5))
        XCTAssertEqual(tabBar.buttons.count, 4)
        let rssSearch = app.buttons["rss-search-toggle"]
        XCTAssertTrue(rssSearch.waitForExistence(timeout: 5))
        let rssHeaderFrames = [app.buttons["settings-link"], rssSearch].map(\.frame)
        func attachHeaderScreenshot(_ tab: String) {
            let attachment = XCTAttachment(screenshot: app.screenshot())
            attachment.name = "\(tab) header"
            attachment.lifetime = .keepAlways
            add(attachment)
        }
        attachHeaderScreenshot("RSS")

        let domains = [
            (id: "articles", japanese: "記事", english: "Articles"),
            (id: "notes", japanese: "ノート", english: "Notes"),
            (id: "images", japanese: "画像", english: "Images"),
            (id: "books", japanese: "書籍", english: "Books"),
        ]
        for (index, domain) in domains.enumerated() {
            if index == 0 {
                app.switchReadingMode()
                XCTAssertLessThan(app.buttons["reading-mode-toggle"].frame.midX, app.buttons["status-filter"].frame.midX)
            } else {
                let tab = tabBar.buttons.element(boundBy: index)
                XCTAssertTrue(tab.label.contains(domain.japanese) || tab.label.contains(domain.english))
                tab.tap()
            }
            let identifier = index < 2 ? "domain-list-\(domain.id)" : "domain-grid-\(domain.id)"
            XCTAssertTrue(app.descendants(matching: .any)[identifier].waitForExistence(timeout: 5))
            XCTAssertFalse(app.navigationBars.firstMatch.staticTexts[domain.japanese].exists)
            XCTAssertFalse(app.navigationBars.firstMatch.staticTexts[domain.english].exists)
            let createButton = app.buttons["create-button"]
            let searchButton = app.buttons["search-button"]
            let settingsLink = app.buttons["settings-link"]
            XCTAssertTrue(createButton.exists)
            XCTAssertTrue(searchButton.exists)
            XCTAssertTrue(settingsLink.exists)
            XCTAssertLessThan(app.buttons["status-filter"].frame.midX, createButton.frame.midX)
            XCTAssertLessThan(createButton.frame.midX, settingsLink.frame.midX)
            XCTAssertLessThan(settingsLink.frame.midX, searchButton.frame.midX)
            for (button, rssFrame) in zip([settingsLink, searchButton], rssHeaderFrames) {
                XCTAssertEqual(button.frame.midX, rssFrame.midX, accuracy: 2, domain.id)
                XCTAssertEqual(button.frame.midY, rssFrame.midY, accuracy: 2, domain.id)
                XCTAssertEqual(button.frame.size.width, rssFrame.size.width, accuracy: 1, domain.id)
                XCTAssertEqual(button.frame.size.height, rssFrame.size.height, accuracy: 1, domain.id)
                XCTAssertGreaterThanOrEqual(button.frame.width, 44, domain.id)
                XCTAssertGreaterThanOrEqual(button.frame.height, 44, domain.id)
            }
            attachHeaderScreenshot(domain.english)
            searchButton.tap()
            if domain.id == "articles" {
                let search = app.textFields["article-search-field"]
                XCTAssertTrue(search.waitForExistence(timeout: 5))
                XCTAssertTrue(app.buttons["article-category-filter"].isHittable)
                XCTAssertFalse(settingsLink.isHittable)
                searchButton.tap()
                XCTAssertTrue(search.waitForNonExistence(timeout: 5))
            } else {
                XCTAssertTrue(app.searchFields.firstMatch.waitForExistence(timeout: 5))
                XCTAssertFalse(settingsLink.isHittable)
                app.buttons["search-close-button"].tap()
            }
            XCTAssertTrue(app.descendants(matching: .any)[identifier].waitForExistence(timeout: 5))
            settingsLink.tap()
            XCTAssertTrue(app.descendants(matching: .any)["settings-view"].waitForExistence(timeout: 5))
            app.navigationBars.buttons.firstMatch.tap()
            XCTAssertTrue(app.descendants(matching: .any)[identifier].waitForExistence(timeout: 5))
        }
        app.buttons["settings-link"].tap()
        XCTAssertTrue(app.descendants(matching: .any)["settings-view"].waitForExistence(timeout: 5))
        app.buttons["sync-management-link"].tap()
        XCTAssertTrue(app.descendants(matching: .any)["sync-management-view"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testMediaTabsUseGridsAndTextTabsUseLists() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures"]
        app.launch()

        let tabs = app.tabBars.firstMatch.buttons
        XCTAssertTrue(tabs.element(boundBy: 0).waitForExistence(timeout: 5))
        app.switchReadingMode()
        XCTAssertTrue(app.descendants(matching: .any)["domain-list-articles"].exists)
        tabs.element(boundBy: 1).tap()
        XCTAssertTrue(app.descendants(matching: .any)["domain-list-notes"].exists)
        tabs.element(boundBy: 2).tap()
        XCTAssertTrue(app.descendants(matching: .any)["domain-grid-images"].exists)
        tabs.element(boundBy: 3).tap()
        XCTAssertTrue(app.descendants(matching: .any)["domain-grid-books"].exists)
    }

    @MainActor
    func testFourDomainTabsDefaultToExportedAndToggleWithOneTap() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-deletion-fixtures", "-AppleLanguages", "(ja)"]
        app.launch()

        let tabs = app.tabBars.firstMatch.buttons
        XCTAssertTrue(tabs.element(boundBy: 0).waitForExistence(timeout: 5))
        for (index, domain) in ["articles", "notes", "images", "books"].enumerated() {
            if index == 0 { app.switchReadingMode() }
            else { tabs.element(boundBy: index).tap() }
            let filter = app.buttons["status-filter"]
            XCTAssertTrue(filter.waitForExistence(timeout: 5))
            XCTAssertTrue(filter.label.contains("公開済み"))
            XCTAssertFalse(filter.staticTexts["公開済み"].exists)
            let prefix = index < 2 ? "domain-record" : "media-cell"
            let exported = app.descendants(matching: .any)["\(prefix)-exported-\(domain)"]
            let unexported = app.descendants(matching: .any)["\(prefix)-unexported-\(domain)"]
            XCTAssertTrue(exported.waitForExistence(timeout: 5))
            XCTAssertFalse(unexported.exists)
            filter.tap()
            XCTAssertTrue(filter.label.contains("未公開"))
            XCTAssertFalse(filter.staticTexts["未公開"].exists)
            XCTAssertTrue(unexported.waitForExistence(timeout: 5))
            XCTAssertFalse(exported.exists)
            tabs.element(boundBy: index == 0 ? 1 : 0).tap()
            tabs.element(boundBy: index).tap()
            XCTAssertTrue(filter.label.contains("未公開"))
            filter.tap()
            XCTAssertTrue(filter.label.contains("公開済み"))
            XCTAssertTrue(exported.waitForExistence(timeout: 5))
            filter.tap()
        }
        app.terminate()
        app.launch()
        app.switchReadingMode()
        XCTAssertTrue(app.buttons["status-filter"].label.contains("公開済み"))
        let screenshot = XCTAttachment(screenshot: app.screenshot())
        screenshot.name = "default-exported-status"
        screenshot.lifetime = .keepAlways
        add(screenshot)
    }

    @MainActor
    func testStatusToggleWithReducedMotionAndEmptyList() {
        assertStatusToggleWithEmptyList(reduceMotion: true)
    }

    @MainActor
    func testStatusFlipWithEmptyList() {
        assertStatusToggleWithEmptyList(reduceMotion: false)
    }

    @MainActor
    private func assertStatusToggleWithEmptyList(reduceMotion: Bool) {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-AppleLanguages", "(ja)"]
        if reduceMotion { app.launchArguments.append("-ui-testing-reduce-motion") }
        app.launch()
        app.switchReadingMode()
        let filter = app.buttons["status-filter"]
        let empty = app.descendants(matching: .any)["domain-empty-articles"]
        let record = app.descendants(matching: .any)["domain-record-article-short"]
        XCTAssertTrue(empty.waitForExistence(timeout: 5))
        XCTAssertTrue(filter.label.contains("公開済み"))
        for _ in 0..<3 {
            filter.tap()
            XCTAssertTrue(record.waitForExistence(timeout: 5))
            XCTAssertTrue(filter.label.contains("未公開"))
            XCTAssertTrue(filter.isEnabled)
            XCTAssertFalse(empty.exists)
            filter.tap()
            XCTAssertTrue(empty.waitForExistence(timeout: 5))
            XCTAssertTrue(filter.label.contains("公開済み"))
            XCTAssertTrue(filter.isEnabled)
            XCTAssertFalse(record.exists)
        }
    }

    @MainActor
    func testArticleAndNoteRowsShowLongTitlesAndOpenTheirDestinations() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-article-links", "-ui-testing-article-thumbnails", "-AppleLanguages", "(ja)"]
        app.launch()

        let tabs = app.tabBars.firstMatch.buttons
        for (index, domain) in ["article", "note"].enumerated() {
            if index == 0 { app.switchReadingMode() }
            else { tabs.element(boundBy: index).tap() }
            app.buttons["status-filter"].tap()
            let shortRow = app.descendants(matching: .any)["domain-record-\(domain)-short"]
            let longRow = app.descendants(matching: .any)["domain-record-\(domain)-long"]
            XCTAssertTrue(shortRow.waitForExistence(timeout: 5))
            XCTAssertTrue(longRow.waitForExistence(timeout: 5))
            XCTAssertGreaterThan(longRow.frame.height, shortRow.frame.height)
            XCTAssertFalse(longRow.staticTexts["未公開"].exists)
            if domain == "article" {
                let rowText = ([longRow.label] + longRow.staticTexts.allElementsBoundByIndex.map(\.label)).joined(separator: " ")
                XCTAssertTrue(rowText.contains("https://example.com/article-long"), rowText)
                XCTAssertTrue(rowText.contains("Archive"), rowText)
                XCTAssertTrue(rowText.contains("An overview of the article"), rowText)
                XCTAssertTrue(app.buttons["domain-record-article-no-cover"].exists)
            }
            let screenshot = XCTAttachment(screenshot: app.screenshot())
            screenshot.name = "\(domain)-list"
            screenshot.lifetime = .keepAlways
            add(screenshot)
            longRow.tap()
            if domain == "article" {
                let url = app.staticTexts["opened-article-url"]
                XCTAssertTrue(url.waitForExistence(timeout: 5))
                XCTAssertEqual(url.label, "https://example.com/article-long")
                XCTAssertFalse(app.descendants(matching: .any)["record-pager"].exists)
            } else {
                let detail = app.descendants(matching: .any)["record-detail-notes"].firstMatch
                XCTAssertTrue(detail.waitForExistence(timeout: 5))
                XCTAssertFalse(detail.staticTexts["未公開"].exists)
                app.navigationBars.buttons.firstMatch.tap()
            }
        }
    }

    @MainActor
    func testArticleCategoryAndSwipeDeletionUpdateTheListAndTotal() {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-article-links", "-AppleLanguages", "(ja)"]
        app.launch()
        app.switchReadingMode()
        let status = app.buttons["status-filter"]
        XCTAssertEqual(status.label, "公開済み (0)")
        status.tap()
        let shortRow = app.buttons["domain-record-article-short"]
        let longRow = app.buttons["domain-record-article-long"]
        XCTAssertTrue(shortRow.waitForExistence(timeout: 5))
        let category = app.buttons["article-category-filter"]
        let toggle = app.buttons["search-button"]
        let search = app.textFields["article-search-field"]

        func chooseCategory(_ name: String) {
            if !search.exists { toggle.tap() }
            XCTAssertTrue(category.waitForExistence(timeout: 5))
            category.tap()
            app.buttons[name].tap()
        }

        let confirmation = app.buttons["article-delete-confirm"].firstMatch

        chooseCategory("Archive")
        XCTAssertTrue(shortRow.waitForNonExistence(timeout: 5))
        XCTAssertTrue(longRow.exists)

        search.tap()
        search.typeText("SHORT\n")
        XCTAssertTrue(app.staticTexts["条件に一致する記事はありません"].waitForExistence(timeout: 5))
        toggle.tap()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
        XCTAssertFalse(shortRow.exists)
        XCTAssertFalse(longRow.exists)
        XCTAssertEqual(status.label, "未公開 (2)")
        status.tap()
        XCTAssertTrue(app.staticTexts["条件に一致する記事はありません"].waitForExistence(timeout: 5))
        XCTAssertEqual(status.label, "公開済み (0)")
        status.tap()

        chooseCategory("Reading")
        XCTAssertTrue(shortRow.waitForExistence(timeout: 5))
        XCTAssertFalse(longRow.exists)
        XCTAssertEqual(search.value as? String, "SHORT")
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = "Articles with keyword and category search"
        attachment.lifetime = .keepAlways
        add(attachment)
        app.buttons["article-search-clear"].tap()
        XCTAssertTrue(longRow.waitForExistence(timeout: 5))
        chooseCategory("Archive")
        toggle.tap()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
        XCTAssertFalse(shortRow.exists)

        app.openArticleDeleteConfirmation(for: longRow)
        confirmation.tap()
        XCTAssertTrue(app.alerts.firstMatch.waitForExistence(timeout: 5))
        app.alerts.buttons["OK"].tap()
        XCTAssertTrue(longRow.exists)
        XCTAssertEqual(status.label, "未公開 (2)")

        chooseCategory("Reading")
        toggle.tap()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
        XCTAssertTrue(shortRow.waitForExistence(timeout: 5))
        app.openArticleDeleteConfirmation(for: shortRow)
        if app.buttons["キャンセル"].exists {
            app.buttons["キャンセル"].tap()
        } else {
            let dismissRegion = app.otherElements["PopoverDismissRegion"]
            XCTAssertTrue(dismissRegion.waitForExistence(timeout: 5))
            dismissRegion.tap()
        }
        XCTAssertTrue(confirmation.waitForNonExistence(timeout: 15))
        XCTAssertTrue(shortRow.exists)
        app.openArticleDeleteConfirmation(for: shortRow)
        confirmation.tap()
        XCTAssertTrue(shortRow.waitForNonExistence(timeout: 5))
        XCTAssertEqual(status.label, "未公開 (1)")
    }

    @MainActor
    func testArticleAndNoteEmptyStatesDoNotCreateBlankRows() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures"]
        app.launch()

        let tabs = app.tabBars.firstMatch.buttons
        for (index, domain) in ["articles", "notes"].enumerated() {
            if index == 0 { app.switchReadingMode() }
            else { tabs.element(boundBy: index).tap() }
            let list = app.descendants(matching: .any)["domain-list-\(domain)"]
            let empty = app.staticTexts["domain-empty-\(domain)"]
            XCTAssertTrue(empty.waitForExistence(timeout: 5))
            XCTAssertEqual(list.cells.count, 0)
            XCTAssertFalse(app.descendants(matching: .any)["initial-loading"].exists)
            let screenshot = XCTAttachment(screenshot: app.screenshot())
            screenshot.name = "\(domain)-empty"
            screenshot.lifetime = .keepAlways
            add(screenshot)
        }
    }

    @MainActor
    func testNoteSaveClosesAfterLocalEnqueue() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures"]
        app.launch()

        app.tabBars.buttons.element(boundBy: 1).tap()
        app.buttons["create-button"].tap()
        let title = app.textFields["create-title-field"]
        XCTAssertTrue(title.waitForExistence(timeout: 5))
        title.tap()
        title.typeText("Saved offline")
        let save = app.buttons["save-button"]
        XCTAssertTrue(save.isEnabled)
        save.tap()
        XCTAssertFalse(title.waitForExistence(timeout: 2))
    }

    @MainActor
    func testBookCoversAlignAcrossColumnsWithDifferentTitleLengths() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures"]
        app.launch()

        app.tabBars.firstMatch.buttons.element(boundBy: 3).tap()
        app.buttons["status-filter"].tap()
        let short = app.descendants(matching: .any)["media-cell-book-short"]
        let long = app.descendants(matching: .any)["media-cell-book-long"]
        XCTAssertTrue(short.waitForExistence(timeout: 5))
        XCTAssertTrue(long.waitForExistence(timeout: 5))
        XCTAssertEqual(short.frame.minY, long.frame.minY, accuracy: 1)
        XCTAssertEqual(short.frame.height, long.frame.height, accuracy: 1)
        let screenshot = XCTAttachment(screenshot: app.screenshot())
        screenshot.name = "books-aligned-grid"
        screenshot.lifetime = .keepAlways
        add(screenshot)
    }
}

extension XCUIApplication {
    @MainActor
    fileprivate func openArticleDeleteConfirmation(for row: XCUIElement, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(row.wait(for: \.isHittable, toEqual: true, timeout: 15), file: file, line: line)
        let trailing = row.coordinate(withNormalizedOffset: CGVector(dx: 0.85, dy: 0.5))
        let leading = row.coordinate(withNormalizedOffset: CGVector(dx: 0.2, dy: 0.5))
        trailing.press(forDuration: 0.1, thenDragTo: leading)

        let delete = buttons["削除"]
        XCTAssertTrue(delete.waitForExistence(timeout: 15), file: file, line: line)
        // The native swipe action can expose a frame without a valid XCTest activation point.
        XCTAssertFalse(delete.frame.isEmpty, file: file, line: line)
        delete.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
        XCTAssertTrue(buttons["article-delete-confirm"].firstMatch.waitForExistence(timeout: 15), file: file, line: line)
    }

    @MainActor
    func switchReadingMode(file: StaticString = #filePath, line: UInt = #line) {
        let toggle = buttons["reading-mode-toggle"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 5), file: file, line: line)
        toggle.tap()
    }

    @MainActor
    func enterText(
        _ text: String,
        into field: XCUIElement,
        expecting expectedValue: String? = nil,
        file: StaticString = #filePath,
        line: UInt = #line
    ) {
        let hittable = XCTNSPredicateExpectation(predicate: NSPredicate(format: "isHittable == true"), object: field)
        XCTAssertEqual(XCTWaiter.wait(for: [hittable], timeout: 10), .completed, file: file, line: line)
        field.tap()
        // Sheet controls can appear before their first tap establishes keyboard focus on CI.
        let keyboard = keyboards.firstMatch
        if !keyboard.waitForExistence(timeout: 5) {
            field.tap()
        }
        guard keyboard.waitForExistence(timeout: 5) else {
            XCTFail("The keyboard did not appear for the input field.", file: file, line: line)
            return
        }
        // Japanese UI launches can initially show the kana keyboard. Switch to
        // Latin input before typing these ASCII fixture values.
        let latinKeyboard = keyboard.buttons["ABC"]
        if latinKeyboard.exists { latinKeyboard.tap() }
        field.typeText(text)
        let expected = expectedValue ?? text
        let entered = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", expected), object: field)
        // A busy Simulator can delay the accessibility snapshot after typing.
        if XCTWaiter.wait(for: [entered], timeout: 15) != .completed {
            XCTAssertEqual(field.value as? String, expected, file: file, line: line)
        }
    }
}
