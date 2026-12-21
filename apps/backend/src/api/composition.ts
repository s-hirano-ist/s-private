import type { IStorageService } from "@s-hirano-ist/s-application/content/storage-port";
import type { EventDispatcher } from "@s-hirano-ist/s-application/events/ports";
import type { MobileDeps } from "@s-hirano-ist/s-application/mobile/deps";
import type { ErrorReporter } from "@s-hirano-ist/s-application/observability/reporter";
import type { RssTimingObserver } from "@s-hirano-ist/s-application/rss/service";
import type { DatabaseClient } from "@s-hirano-ist/s-infrastructure/database";
import type { PushConfig } from "@s-hirano-ist/s-infrastructure/notifications/web-push-sender";
import type { createVectorSearch } from "@s-hirano-ist/s-infrastructure/search/vector-search";
import { createReadQueries } from "@s-hirano-ist/s-application/content/queries";
import { createPushDeliveryService } from "@s-hirano-ist/s-application/notifications/push-notification-service";
import {
	createRssCommands,
	createRssQueries,
} from "@s-hirano-ist/s-application/rss/service";
import { ArticlesDomainService } from "@s-hirano-ist/s-core/articles/services/articles-domain-service";
import { CategoryService } from "@s-hirano-ist/s-core/articles/services/category-service";
import { BooksDomainService } from "@s-hirano-ist/s-core/books/services/books-domain-service";
import { ImagesDomainService } from "@s-hirano-ist/s-core/images/services/images-domain-service";
import { NotesDomainService } from "@s-hirano-ist/s-core/notes/services/notes-domain-service";
import { createCategoryCommandRepository } from "@s-hirano-ist/s-infrastructure/articles/category-command-repository";
import { createArticlesCommandRepository } from "@s-hirano-ist/s-infrastructure/articles/command-repository";
import { createArticlesQueryRepositories } from "@s-hirano-ist/s-infrastructure/articles/query-repository";
import { createBooksCommandRepository } from "@s-hirano-ist/s-infrastructure/books/command-repository";
import { createBooksQueryRepository } from "@s-hirano-ist/s-infrastructure/books/query-repository";
import { createMediaDeletionQueue } from "@s-hirano-ist/s-infrastructure/content/media-deletion-queue";
import { createMediaLock } from "@s-hirano-ist/s-infrastructure/content/media-lock";
import { createMediaReader } from "@s-hirano-ist/s-infrastructure/content/media-reader";
import { createContentQueryRepository } from "@s-hirano-ist/s-infrastructure/content/query-repository";
import { sharpImageProcessor } from "@s-hirano-ist/s-infrastructure/content/sharp-image-processor";
import { createPostCommitDispatcher } from "@s-hirano-ist/s-infrastructure/events/post-commit-dispatcher";
import { createImagesCommandRepository } from "@s-hirano-ist/s-infrastructure/images/command-repository";
import { createImagesQueryRepository } from "@s-hirano-ist/s-infrastructure/images/query-repository";
import { createMobilePersistence } from "@s-hirano-ist/s-infrastructure/mobile/prisma-persistence";
import { createNotesCommandRepository } from "@s-hirano-ist/s-infrastructure/notes/command-repository";
import { createNotesQueryRepository } from "@s-hirano-ist/s-infrastructure/notes/query-repository";
import { createPushSubscriptionRepository } from "@s-hirano-ist/s-infrastructure/notifications/prisma-push-subscription-repository";
import {
	validatePushConfig,
	createWebPushSender,
} from "@s-hirano-ist/s-infrastructure/notifications/web-push-sender";
import { fetchFeed } from "@s-hirano-ist/s-infrastructure/rss/fetch-feed";
import {
	createRssCommandRepository,
	createRssQueryRepository,
} from "@s-hirano-ist/s-infrastructure/rss/repository";
import { createSearchIndex } from "@s-hirano-ist/s-infrastructure/search/search-index";
import { createTransactionalDatabase } from "@s-hirano-ist/s-infrastructure/transaction";
import { createWidgetRepository } from "@s-hirano-ist/s-infrastructure/widget/repository";
import { createPushService } from "s-private-backend/api/push-service";
import { createReadService } from "s-private-backend/api/read-service";
import { createUploadService } from "s-private-backend/api/upload-service";
import { createWriteService } from "s-private-backend/api/write-service";
import { createRssFailureReporter } from "s-private-backend/rss/failure-reporter";

export type ApiServicesConfig = {
	chunks: MobileDeps["chunks"];
	database: DatabaseClient;
	eventDispatcher: EventDispatcher;
	flushReports: () => Promise<unknown>;
	push: PushConfig;
	reporter: Pick<ErrorReporter, "captureException">;
	rssRetryComplete?: Parameters<typeof createRssQueryRepository>[1];
	rssTiming?: RssTimingObserver;
	searchVectors: ReturnType<typeof createVectorSearch>;
	storage: { books: IStorageService; images: IStorageService };
};

/** Shared composition: raw repositories and domain services, without Web caches or Next.js. */
export function createApiServices(config: ApiServicesConfig) {
	const { storage } = config;
	const { database, transactions } = createTransactionalDatabase(
		config.database,
	);
	const eventDispatcher = createPostCommitDispatcher(
		config.eventDispatcher,
		config.reporter,
	);
	const mediaLock = createMediaLock(config.database);
	const deletionQueue = createMediaDeletionQueue(
		database,
		mediaLock,
		storage,
		(error) => config.reporter.captureException(error),
	);
	const persistence = createMobilePersistence(database);
	const mobile: MobileDeps = {
		transactions,
		accounts: persistence,
		content: persistence,
		sync: persistence,
		operations: persistence,
		uploads: persistence,
		errors: persistence,
		chunks: config.chunks,
	};
	const { articlesQueryRepository, categoryQueryRepository } =
		createArticlesQueryRepositories(database);
	const categoryCommandRepository = createCategoryCommandRepository(database);
	const notesQueryRepository = createNotesQueryRepository(database);
	const imagesQueryRepository = createImagesQueryRepository(database);
	const booksQueryRepository = createBooksQueryRepository(database);
	const domainServiceFactory = {
		createArticlesDomainService: () =>
			new ArticlesDomainService(articlesQueryRepository),
		createCategoryService: () =>
			new CategoryService(categoryQueryRepository, categoryCommandRepository),
		createNotesDomainService: () =>
			new NotesDomainService(notesQueryRepository),
		createImagesDomainService: () =>
			new ImagesDomainService(imagesQueryRepository),
		createBooksDomainService: () =>
			new BooksDomainService(booksQueryRepository),
	};
	const writes = createWriteService({
		imageProcessor: sharpImageProcessor,
		articles: {
			commandRepository: createArticlesCommandRepository(database),
			domainServiceFactory,
			eventDispatcher,
		},
		notes: {
			commandRepository: createNotesCommandRepository(database),
			domainServiceFactory,
			eventDispatcher,
		},
		images: {
			transactions,
			deletionQueue,
			mediaLock,
			commandRepository: createImagesCommandRepository(database),
			storageService: storage.images,
			domainServiceFactory,
			eventDispatcher,
		},
		books: {
			transactions,
			deletionQueue,
			mediaLock,
			commandRepository: createBooksCommandRepository(database),
			storageService: storage.books,
			domainServiceFactory,
			eventDispatcher,
		},
		mobile,
	});
	const pushRepository = createPushSubscriptionRepository(database);
	const pushDelivery = createPushDeliveryService(
		createWebPushSender(config.push),
		pushRepository,
		config.reporter,
	);
	return {
		mobile,
		cleanupMedia: () => deletionQueue.drain(),
		pushDelivery,
		reads: createReadService(
			createReadQueries({
				content: mobile.content,
				sync: mobile.sync,
				query: createContentQueryRepository(database),
				search: createSearchIndex(config.searchVectors),
				media: {
					images: createMediaReader(storage.images),
					books: createMediaReader(storage.books),
				},
			}),
		),
		rssReads: createRssQueries(
			createRssQueryRepository(config.database, config.rssRetryComplete),
			config.rssTiming,
		),
		mutations: {
			widget: createWidgetRepository(database),
			rss: createRssCommands(
				createRssCommandRepository(config.database, config.rssRetryComplete),
				fetchFeed,
				createRssFailureReporter(config.reporter, config.flushReports),
				config.rssTiming,
			),
			writes,
			uploads: createUploadService(mobile, writes, config.reporter),
			push: createPushService(
				pushRepository,
				() => validatePushConfig(config.push).publicKey,
				pushDelivery.sendPushToSubscription,
				config.reporter,
			),
		},
	};
}
