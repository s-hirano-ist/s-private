import type { MediaCreationInput } from "@s-hirano-ist/s-application/content/media-input";
import type { IStorageService } from "@s-hirano-ist/s-application/content/storage-port";
import { withStoragePhase } from "@s-hirano-ist/s-application/diagnostics/storage-phase-error";

type MediaUpload = Pick<
	MediaCreationInput,
	"path" | "originalBuffer" | "thumbnailBuffer"
>;

export async function uploadMediaVariants(
	{ path, originalBuffer, thumbnailBuffer }: MediaUpload,
	storageService: Pick<IStorageService, "uploadImage">,
	assertActive: () => Promise<void>,
	additionalContext: Record<string, unknown>,
): Promise<void> {
	const variants = [
		["original", originalBuffer],
		["thumbnail", thumbnailBuffer],
	] as const;

	for (const [variant, bytes] of variants) {
		await assertActive();
		const isThumbnail = variant === "thumbnail";
		await withStoragePhase(
			{ phase: `upload-${variant}`, path, isThumbnail, additionalContext },
			() => storageService.uploadImage(path, bytes, isThumbnail),
		);
	}
}
