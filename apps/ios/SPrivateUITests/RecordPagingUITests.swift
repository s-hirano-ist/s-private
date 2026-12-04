import XCTest

final class RecordPagingUITests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    private func launch() -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments += ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-paging-fixtures", "-ui-testing-article-links", "-AppleLanguages", "(ja)"]
        app.launch()
        return app
    }

    @MainActor
    private func assertPage(_ app: XCUIApplication, _ domain: String, _ id: String, file: StaticString = #filePath, line: UInt = #line) {
        let pager = app.descendants(matching: .any)["record-pager"].firstMatch
        XCTAssertTrue(NSPredicate(format: "value == %@", "\(domain):\(id)").evaluate(with: pager) ||
                      XCTWaiter.wait(for: [XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "\(domain):\(id)"), object: pager)], timeout: 5) == .completed,
                      file: file, line: line)
    }

    @MainActor
    func testNotesAndMediaSwipeAndReturnToList() throws {
        let app = launch()
        for (index, domain) in ["notes", "images", "books"].enumerated() {
            app.tabBars.buttons.element(boundBy: index + 2).tap()
            let prefix = domain == "notes" ? "domain-record-" : "media-cell-"
            app.descendants(matching: .any)[prefix + "page-00"].firstMatch.tap()
            if domain == "images" {
                XCTAssertTrue(app.galleryPosition("1 / 32").waitForExistence(timeout: 5))
                let scroll = app.scrollViews["media-preview-scroll"].firstMatch
                scroll.swipeLeft()
                XCTAssertTrue(app.galleryPosition("2 / 32").waitForExistence(timeout: 5))
                scroll.swipeRight()
                XCTAssertTrue(app.galleryPosition("1 / 32").waitForExistence(timeout: 5))
                scroll.swipeRight()
                XCTAssertTrue(app.galleryPosition("1 / 32").exists)
                scroll.pinch(withScale: 2, velocity: 1)
                XCTAssertNotEqual(app.images["media-preview-image"].firstMatch.value as? String, "100%")
                scroll.swipeLeft()
                XCTAssertTrue(app.galleryPosition("1 / 32").exists)
                app.buttons["閉じる"].tap()
                XCTAssertTrue(app.descendants(matching: .any)[prefix + "page-00"].firstMatch.isHittable)
                continue
            }
            assertPage(app, domain, "page-00")
            // Send horizontal gestures to the pager, not the nested vertical
            // detail ScrollView. A slow gesture also completes under CI load.
            let pager = app.descendants(matching: .any)["record-pager"].firstMatch
            pager.swipeLeft(velocity: .slow)
            assertPage(app, domain, "page-01")
            pager.swipeRight(velocity: .slow)
            assertPage(app, domain, "page-00")
            pager.swipeRight(velocity: .slow)
            assertPage(app, domain, "page-00")
            app.navigationBars.buttons.firstMatch.tap()
            XCTAssertTrue(app.descendants(matching: .any)[prefix + "page-00"].firstMatch.isHittable)
        }
    }

    @MainActor
    func testLongNoteCancelledDragAndConsecutiveSwipes() throws {
        let app = launch()
        app.tabBars.buttons.element(boundBy: 2).tap()
        app.descendants(matching: .any)["domain-record-page-00"].firstMatch.tap()
        assertPage(app, "notes", "page-00")
        let pager = app.descendants(matching: .any)["record-pager"].firstMatch
        let start = pager.coordinate(withNormalizedOffset: CGVector(dx: 0.7, dy: 0.5))
        start.press(forDuration: 0.05, thenDragTo: pager.coordinate(withNormalizedOffset: CGVector(dx: 0.62, dy: 0.5)),
                    withVelocity: .slow, thenHoldForDuration: 0.5)
        assertPage(app, "notes", "page-00")
        for _ in 0..<3 { pager.swipeLeft(velocity: .fast) }
        assertPage(app, "notes", "page-03")
        let title = app.staticTexts["Paging notes 3"].firstMatch
        XCTAssertEqual(title.frame.minX, app.windows.firstMatch.frame.minX + 16, accuracy: 2)
        XCTAssertGreaterThanOrEqual(title.frame.minX, pager.frame.minX)
        XCTAssertLessThanOrEqual(title.frame.maxX, pager.frame.maxX)
        let screenshot = XCTAttachment(screenshot: app.screenshot())
        screenshot.name = "Long note after consecutive swipes"
        screenshot.lifetime = .keepAlways
        add(screenshot)
        for _ in 0..<3 { pager.swipeRight(velocity: .fast) }
        assertPage(app, "notes", "page-00")
        let detail = app.scrollViews["record-detail-notes"].firstMatch
        detail.swipeUp()
        assertPage(app, "notes", "page-00")
        let delete = app.buttons["record-delete-button"]
        XCTAssertTrue(delete.waitForNonExistence(timeout: 3))
        detail.swipeDown()
        XCTAssertTrue(delete.waitForExistence(timeout: 3))
        detail.swipeUp()
        XCTAssertTrue(delete.waitForNonExistence(timeout: 3))
        pager.swipeLeft()
        assertPage(app, "notes", "page-01")
        XCTAssertTrue(delete.waitForExistence(timeout: 3))
    }

    @MainActor
    func testImageGridMinimizesAndRestoresBars() {
        let app = launch()
        let tabs = app.tabBars.buttons
        tabs["画像"].tap()
        let grid = app.scrollViews["domain-grid-images"]
        let search = app.buttons["search-button"]
        XCTAssertTrue(grid.waitForExistence(timeout: 5))
        XCTAssertTrue(search.isHittable)
        XCTAssertEqual(tabs.count, 5)
        grid.swipeUp(velocity: .slow)
        XCTAssertTrue(search.waitForNonExistence(timeout: 3))
        XCTAssertEqual(tabs.count, 1)
        let screenshot = XCTAttachment(screenshot: app.screenshot())
        screenshot.name = "Image grid with compact tab bar"
        screenshot.lifetime = .keepAlways
        add(screenshot)
        grid.swipeDown()
        XCTAssertTrue(search.waitForExistence(timeout: 3))
        if tabs.count == 1 { grid.swipeDown() }
        XCTAssertTrue(tabs["RSS"].waitForExistence(timeout: 3))
        XCTAssertEqual(tabs.count, 5)
    }

    @MainActor
    func testArticleListLoadsPastThirtyAndKeepsSearchWhenScrolled() {
        let app = launch()
        app.tabBars.buttons["記事"].tap()
        let articles = app.collectionViews["domain-list-articles"].firstMatch
        let toggle = app.buttons["search-button"]
        let search = app.textFields["article-search-field"]
        toggle.tap()
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        search.tap()
        search.typeText("Paging articles\n")

        assertScrollReachesLastRecord(app, in: articles, prefix: "domain-record-")
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))

        for _ in 0..<12 {
            if toggle.isHittable { break }
            articles.swipeDown()
        }
        XCTAssertTrue(toggle.isHittable)
        toggle.tap()
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        XCTAssertEqual(search.value as? String, "Paging articles")
        toggle.tap()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
    }

    @MainActor
    func testImageGridLoadsPastThirtyWhenScrolled() {
        let app = launch()
        app.tabBars.buttons["画像"].tap()
        let images = app.scrollViews["domain-grid-images"]
        assertScrollReachesLastRecord(app, in: images, prefix: "media-cell-")
    }

    @MainActor
    private func assertScrollReachesLastRecord(_ app: XCUIApplication, in scrollView: XCUIElement, prefix: String,
                                               file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(scrollView.waitForExistence(timeout: 5), file: file, line: line)
        let last = app.descendants(matching: .any)[prefix + "page-31"].firstMatch
        XCTAssertFalse(last.isHittable, file: file, line: line)
        for _ in 0..<12 {
            if last.isHittable { break }
            scrollView.swipeUp()
        }
        XCTAssertTrue(last.isHittable, file: file, line: line)
        scrollView.swipeUp()
        XCTAssertTrue(last.isHittable, file: file, line: line)
        XCTAssertEqual(app.descendants(matching: .any).matching(identifier: prefix + "page-31").count, 1,
                       file: file, line: line)
        XCTAssertFalse(app.buttons["さらに読み込む"].exists, file: file, line: line)
    }

    @MainActor
    func testPagingContinuesPastThirtyAndStopsAtLastRecord() throws {
        let app = launch()
        app.tabBars.buttons.element(boundBy: 2).tap()
        let list = app.descendants(matching: .any)["domain-list-notes"]
        let row = app.descendants(matching: .any)["domain-record-page-28"]
        for _ in 0..<12 {
            if row.exists && row.isHittable { break }
            list.swipeUp()
        }
        XCTAssertTrue(row.isHittable)
        row.tap()
        assertPage(app, "notes", "page-28")
        for index in 29...31 {
            app.descendants(matching: .any)["record-detail-notes"].firstMatch.swipeLeft()
            assertPage(app, "notes", String(format: "page-%02d", index))
        }
        app.descendants(matching: .any)["record-detail-notes"].firstMatch.swipeLeft()
        assertPage(app, "notes", "page-31")
        app.navigationBars.buttons.firstMatch.tap()
        XCTAssertTrue(row.isHittable)
    }

    @MainActor
    private func launchSearch() -> XCUIApplication {
        let app = launch()
        app.tabBars.buttons["ノート"].tap()
        app.buttons["search-button"].tap()
        let search = app.searchFields.firstMatch
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        search.tap()
        search.typeText("Cross-domain\n")
        return app
    }

    @MainActor
    func testArticleSearchResultOpensItsURL() {
        let app = launch()
        app.tabBars.buttons["記事"].tap()
        let toggle = app.buttons["search-button"]
        toggle.tap()
        let search = app.textFields["article-search-field"]
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        app.enterText("Cross-domain", into: search)
        search.typeText("\n")
        let row = app.buttons["domain-record-page-00"]
        XCTAssertTrue(row.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["domain-record-page-01"].exists)
        toggle.tap()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
        row.tap()
        XCTAssertFalse(app.descendants(matching: .any)["record-pager"].exists)
        let openedURL = app.staticTexts["opened-article-url"]
        XCTAssertTrue(openedURL.waitForExistence(timeout: 5))
        XCTAssertEqual(openedURL.label, "https://example.com/page-00")
    }

    @MainActor
    func testSearchSwipesAcrossDomainsAndUpdatesDeleteToolbar() {
        let app = launchSearch()
        let row = app.buttons["search-result-notes-page-00"]
        XCTAssertTrue(row.waitForExistence(timeout: 5))
        row.tap()
        assertPage(app, "notes", "page-00")
        for (current, next) in [("notes", "books"), ("books", "images")] {
            app.descendants(matching: .any)["record-detail-\(current)"].firstMatch.swipeLeft()
            assertPage(app, next, "page-00")
        }
        XCTAssertTrue(app.buttons["record-delete-menu"].exists)
        app.buttons["record-delete-menu"].tap()
        app.buttons["削除"].tap()
        XCTAssertTrue(app.staticTexts["この項目を削除しますか？"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testDeleteAfterSwipingRemovesTheSelectedRecord() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-deletion-fixtures", "-ui-testing-action-layout", "-action-paging", "-AppleLanguages", "(ja)"]
        app.launch()
        assertPage(app, "notes", "exported-notes")
        app.descendants(matching: .any)["record-detail-notes"].firstMatch.swipeLeft()
        assertPage(app, "notes", "unexported-notes")
        app.buttons["record-delete-button"].tap()
        XCTAssertTrue(app.staticTexts["この項目を削除しますか？"].waitForExistence(timeout: 5))
        app.buttons["record-delete-confirm"].firstMatch.tap()
        let complete = app.buttons["fixture-complete"]
        expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: complete)
        // The paged detail updates its selection before the fixture request is
        // exposed. A loaded CI simulator can take longer than the default
        // interaction timeout to publish that state.
        waitForExpectations(timeout: 10)
        app.descendants(matching: .any)["record-detail-notes"].firstMatch.swipeRight()
        assertPage(app, "notes", "unexported-notes")
        complete.tap()
        XCTAssertTrue(app.staticTexts["fixture-deleted"].waitForExistence(timeout: 5))
        XCTAssertEqual(app.staticTexts["fixture-original-record"].label, "present")
        XCTAssertEqual(app.staticTexts["fixture-next-record"].label, "missing")
    }

}
