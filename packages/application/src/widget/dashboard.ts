export type WidgetCounts = {
	unexportedArticleCount: number;
	unreadRssCount: number;
};

export type WidgetRepository = {
	counts(userId: string): Promise<WidgetCounts>;
	findOwner(tokenHash: string, now: Date): Promise<string | null>;
	register(
		userId: string,
		installationId: string,
		tokenHash: string,
		expiresAt: Date,
	): Promise<void>;
	revoke(userId: string, installationId: string): Promise<void>;
};
