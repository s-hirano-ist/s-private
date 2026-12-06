"use client";

import type { searchContentFromClient } from "@/application-services/search/search-content-from-client";
import type { ServerAction } from "@/common/types";
import type { ReactNode } from "react";
import {
	createSessionDraft,
	noteDraftFields,
} from "@/common/forms/session-draft";
import { BackButton } from "@/components/common/back-button";
import {
	CreateFlowContext,
	type CreateOutcome,
} from "@/components/common/forms/create-flow-context";
import { Link } from "@/infrastructures/i18n/routing";
import { Button } from "@s-hirano-ist/s-ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@s-hirano-ist/s-ui/dialog";
import { cn } from "@s-hirano-ist/s-ui/utils/cn";
import {
	ArrowLeftRightIcon,
	BookOpenIcon,
	FileTextIcon,
	ImageIcon,
	PlusIcon,
	SearchIcon,
	RssIcon,
	SettingsIcon,
	StickyNoteIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SearchDrawer } from "./search-drawer";
import { useViewerCount } from "./viewer-count-context";

const domains = [
	{
		key: "articles",
		href: "/articles",
		unexportedHref: "/articles/unexported",
		icon: FileTextIcon,
	},
	{
		key: "notes",
		href: "/notes",
		unexportedHref: "/notes/unexported",
		icon: StickyNoteIcon,
	},
	{
		key: "images",
		href: "/images",
		unexportedHref: "/images/unexported",
		icon: ImageIcon,
	},
	{
		key: "books",
		href: "/books",
		unexportedHref: "/books/unexported",
		icon: BookOpenIcon,
	},
] as const;

type Domain = (typeof domains)[number]["key"];

type Props = {
	draftOwner?: string;
	forms: Record<Domain, ReactNode>;
	search: typeof searchContentFromClient;
};

function getNavigationState(pathname: string) {
	const segments = pathname.split("/").filter(Boolean);
	const route = segments[1];
	const bookDetailDomain = route === "book" ? "books" : undefined;
	const noteDetailDomain = route === "note" ? "notes" : undefined;
	const domain =
		domains.find((item) => item.key === route)?.key ??
		bookDetailDomain ??
		noteDetailDomain;
	const isContent = route === "book" || route === "note";
	const isExported = isContent || segments[2] !== "unexported";
	const isSavedRss = route === "rss" && segments[2] === "saved";
	const title = route === "rss" ? "rss" : "settings";
	return { route, domain, isExported, isContent, isSavedRss, title };
}

function displayedViewerCount(
	isExported: boolean,
	domain: Domain | undefined,
	viewer: ReturnType<typeof useViewerCount>,
) {
	return isExported && viewer !== null && viewer.domain === domain
		? viewer.count
		: null;
}

function clearNoteDraft(
	domain: Domain,
	store: ReturnType<typeof createSessionDraft> | null,
) {
	if (domain === "notes") store?.clear();
}

function restoreNoteDraft(
	current: Partial<Record<Domain, FormData>>,
	stored?: FormData,
) {
	return stored && !current.notes ? { ...current, notes: stored } : current;
}

function useNoteDraftStorage(draftOwner?: string) {
	const draftStorage = useRef<ReturnType<typeof createSessionDraft> | null>(
		null,
	);
	useEffect(() => {
		const store = draftOwner
			? createSessionDraft(draftOwner, "notes", "create", noteDraftFields)
			: null;
		draftStorage.current = store;
		const flush = () => store?.flush();
		window.addEventListener("pagehide", flush);
		return () => {
			window.removeEventListener("pagehide", flush);
			store?.dispose();
			draftStorage.current = null;
		};
	}, [draftOwner]);
	const flushDraft = useCallback(() => draftStorage.current?.flush(), []);
	return { draftStorage, flushDraft };
}

function navigationTabClassName(active: boolean) {
	return cn(
		"flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary dark:text-foreground",
		active && "bg-primary/15 font-medium text-foreground shadow-sm",
	);
}

function RssStatus({ saved }: { saved: boolean }) {
	const viewer = useViewerCount();
	const count = viewer?.domain === "rss" ? viewer.count : null;
	const t = useTranslations("rss");
	const nav = useTranslations("navigation");
	const current = t(saved ? "saved" : "unread");
	const next = t(saved ? "unread" : "saved");
	return (
		<nav aria-label={t("views")} className="mr-auto min-w-0">
			<Link
				aria-label={`${t("switchView", { current, next })}${count === null ? "" : nav("contentCount", { count })}`}
				className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary/10 px-3 text-xs font-medium whitespace-nowrap text-foreground transition-colors duration-200 hover:bg-primary/20"
				href={saved ? "/rss" : "/rss/saved"}
			>
				{current}
				{count !== null && nav("contentCount", { count })}
				<ArrowLeftRightIcon aria-hidden="true" className="size-3.5" />
			</Link>
		</nav>
	);
}

function ContentStatus({
	domain,
	isExported,
	isContent,
	count,
	onSwitch,
}: {
	count: number | null;
	domain: (typeof domains)[number];
	isContent: boolean;
	isExported: boolean;
	onSwitch: () => void;
}) {
	const t = useTranslations("navigation");
	return (
		<nav aria-label={t("status")} className="mr-auto min-w-0">
			{isContent ? (
				<BackButton />
			) : (
				<Link
					aria-label={`${t("switchStatus", {
						current: t(isExported ? "exported" : "unexported"),
						next: t(isExported ? "unexported" : "exported"),
					})}${count === null ? "" : t("contentCount", { count })}`}
					className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary/10 px-3 text-xs font-medium whitespace-nowrap text-foreground transition-colors duration-200 hover:bg-primary/20"
					href={isExported ? domain.unexportedHref : domain.href}
					onClick={onSwitch}
				>
					{t(isExported ? "exported" : "unexported")}
					{count !== null && t("contentCount", { count })}
					<ArrowLeftRightIcon aria-hidden="true" className="size-3.5" />
				</Link>
			)}
		</nav>
	);
}

export function AppNavigation({ forms, search, draftOwner }: Props) {
	const t = useTranslations("navigation");
	const { draftStorage, flushDraft } = useNoteDraftStorage(draftOwner);
	const pathname = usePathname();
	const [createOpen, setCreateOpen] = useState(false);
	const [createDomain, setCreateDomain] = useState<Domain | null>(null);
	const [drafts, setDrafts] = useState<Partial<Record<Domain, FormData>>>({});
	const [draftVersion, setDraftVersion] = useState(0);
	const [createPending, setCreatePending] = useState(false);
	const createPendingRef = useRef(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const { route, domain, isExported, isContent, isSavedRss, title } =
		getNavigationState(pathname);
	const isRss = route === "rss";
	const isReading = isRss || domain === "articles";
	const rssHref = isSavedRss ? "/rss/saved" : "/rss";
	const ReadingModeIcon = isRss ? FileTextIcon : RssIcon;
	const activeDomain = domains.find((item) => item.key === domain);
	const viewerCount = useViewerCount();
	const count = displayedViewerCount(isExported, domain, viewerCount);

	const submitCreate = (
		formData: FormData,
		execute: (data: FormData) => Promise<CreateOutcome>,
		afterSubmit: (response: ServerAction) => void,
	) => {
		if (createPendingRef.current || createDomain === null) return;
		const submittedDomain = createDomain;
		createPendingRef.current = true;
		setCreatePending(true);
		setCreateOpen(false);
		void (async () => {
			try {
				const { response, retryData } = await execute(formData);
				afterSubmit(response);
				if (response.success) {
					clearNoteDraft(submittedDomain, draftStorage.current);
					setDrafts((current) => ({
						...current,
						[submittedDomain]: undefined,
					}));
					setDraftVersion((current) => current + 1);
				} else {
					setDrafts((current) => ({
						...current,
						[submittedDomain]: retryData ?? formData,
					}));
					setCreateDomain(submittedDomain);
					setDraftVersion((current) => current + 1);
					setCreateOpen(true);
				}
			} catch {
				afterSubmit({ success: false, message: "error" });
				setDrafts((current) => ({ ...current, [submittedDomain]: formData }));
				setCreateDomain(submittedDomain);
				setDraftVersion((current) => current + 1);
				setCreateOpen(true);
			} finally {
				createPendingRef.current = false;
				setCreatePending(false);
			}
		})();
	};

	let headerControls: ReactNode;
	if (isRss) {
		headerControls = <RssStatus saved={isSavedRss} />;
	} else if (activeDomain) {
		headerControls = (
			<>
				<ContentStatus
					domain={activeDomain}
					isExported={isExported}
					isContent={isContent}
					count={count}
					onSwitch={() => {
						flushDraft();
						setCreateOpen(false);
					}}
				/>
				<Button
					aria-label={t("create")}
					className="size-9 shrink-0 rounded-full bg-linear-to-br from-primary to-primary-grad text-primary-foreground shadow-[0_4px_20px_rgb(var(--sui-primary)/0.4)] ring-2 ring-background transition-all duration-200 hover:scale-105 hover:text-primary-foreground hover:shadow-[0_6px_28px_rgb(var(--sui-primary)/0.5)] active:scale-95"
					disabled={createPending}
					onClick={() => {
						if (domain === "notes") {
							const stored = draftStorage.current?.read();
							setDrafts((current) => restoreNoteDraft(current, stored));
						}
						setCreateDomain(domain ?? null);
						setCreateOpen(true);
					}}
					size="icon"
					type="button"
					variant="default"
				>
					<PlusIcon />
				</Button>
			</>
		);
	} else if (route === "settings") {
		headerControls = null;
	} else {
		headerControls = (
			<h1 className="mr-auto text-base font-semibold text-foreground">
				{t(title)}
			</h1>
		);
	}
	return (
		<>
			<header
				className={cn(
					"sticky top-3 z-40 mx-auto flex min-h-14 w-[calc(100%-1.5rem)] max-w-3xl flex-nowrap items-center gap-1 rounded-full border border-nav-border/10 bg-nav-surface/70 px-2 py-1 text-foreground shadow-lg backdrop-blur-xl sm:gap-2 sm:px-3",
					route === "settings" && "mr-3 ml-auto min-h-0 w-fit sm:mr-0",
				)}
			>
				{isReading && (
					<Link
						aria-label={t("switchReadingMode", {
							next: t(isRss ? "articles" : "rss"),
						})}
						className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-foreground transition-colors duration-200 hover:bg-primary/20"
						href={isRss ? "/articles" : "/rss"}
					>
						<ReadingModeIcon aria-hidden="true" className="size-5" />
					</Link>
				)}
				{headerControls}
				<Button
					aria-label={t("search")}
					className="shrink-0 rounded-full text-foreground transition-colors duration-200 hover:bg-primary/10"
					onClick={() => setSearchOpen(true)}
					size="icon"
					type="button"
					variant="ghost"
				>
					<SearchIcon />
				</Button>
				{route !== "settings" && (
					<Link
						aria-label={t("settings")}
						className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:bg-primary/10"
						href="/settings"
					>
						<SettingsIcon aria-hidden="true" className="size-5" />
					</Link>
				)}
			</header>
			<footer className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-full border border-nav-border/10 bg-nav-surface/70 shadow-lg backdrop-blur-xl">
				<nav
					aria-label={t("contentTypes")}
					className="grid h-14 grid-cols-4 gap-0.5 p-1"
				>
					{domains.map((item) => {
						const isReadingTab = item.key === "articles";
						const active = isReadingTab ? isReading : domain === item.key;
						const Icon = isReadingTab ? RssIcon : item.icon;
						const contentHref = isExported ? item.href : item.unexportedHref;
						const href =
							isReadingTab && domain !== "articles" ? rssHref : contentHref;
						return (
							<Link
								aria-current={active ? "page" : undefined}
								className={navigationTabClassName(active)}
								href={href}
								key={item.key}
								onClick={() => {
									flushDraft();
									setCreateOpen(false);
								}}
							>
								<Icon
									aria-hidden="true"
									className={cn("size-5", active && "text-primary")}
								/>
								<span>{t(isReadingTab ? "reading" : item.key)}</span>
							</Link>
						);
					})}
				</nav>
			</footer>
			{createDomain && (
				<CreateFlowContext
					value={{
						domain: createDomain,
						draft: drafts[createDomain],
						draftVersion,
						pending: createPending,
						submit: submitCreate,
						...(createDomain === "notes"
							? {
									updateDraft: (data: FormData) => {
										setDrafts((current) => ({ ...current, notes: data }));
										draftStorage.current?.schedule(data);
									},
									flushDraft,
									discardDraft: () => {
										draftStorage.current?.clear();
										setDrafts((current) => ({ ...current, notes: undefined }));
										setDraftVersion((current) => current + 1);
									},
								}
							: {}),
					}}
				>
					<Dialog
						onOpenChange={(open) => {
							flushDraft();
							setCreateOpen(open);
						}}
						open={createOpen}
					>
						<DialogContent className="max-h-[85dvh] overflow-y-auto">
							<DialogHeader>
								<DialogTitle>{t("create")}</DialogTitle>
							</DialogHeader>
							{forms[createDomain]}
						</DialogContent>
					</Dialog>
				</CreateFlowContext>
			)}
			{searchOpen && (
				<SearchDrawer
					onOpenChange={setSearchOpen}
					open={searchOpen}
					search={search}
				/>
			)}
		</>
	);
}
