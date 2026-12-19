import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, waitFor, within } from "storybook/test";
import { EditableImageStack, ImageStack } from "./image-stack";

const mockData = [
	{
		id: "1",
		alt: "App icon",
		originalPath: "/icons/icon-192.png",
		thumbnailPath: "/icons/icon-192.png",
		width: 192,
		height: 192,
	},
	{
		id: "2",
		alt: "Large app icon",
		originalPath: "/icons/icon-512.png",
		thumbnailPath: "/icons/icon-192.png",
		width: 512,
		height: 512,
	},
	{
		id: "3",
		alt: "Not found illustration",
		originalPath: "/not-found.png",
		thumbnailPath: "/not-found.png",
	},
];

const imageStackMeta = {
	component: ImageStack,
} satisfies Meta<typeof ImageStack>;

export default imageStackMeta;

type ImageStackStory = StoryObj<typeof imageStackMeta>;

const openAndCloseLightbox: NonNullable<ImageStackStory["play"]> = async ({
	canvas,
	canvasElement,
	userEvent,
}) => {
	const body = within(canvasElement.ownerDocument.body);

	for (const image of [mockData[1], mockData[0]]) {
		await userEvent.click(
			canvas.getByRole("button", { name: `Open ${image.alt} in lightbox` }),
		);
		const dialog = await body.findByRole("dialog", { name: "Lightbox" });
		const lightbox = within(dialog);
		const slide = await lightbox.findByRole("img", { name: image.alt });
		await expect(slide).toHaveAttribute("src", image.originalPath);
		await expect(slide.closest("[inert]")).toBeNull();
		await userEvent.click(lightbox.getByRole("button", { name: "Close" }));
		await waitFor(() => expect(dialog).not.toBeInTheDocument());
	}
};

export const Default: ImageStackStory = {
	args: {
		data: mockData,
	},
	play: openAndCloseLightbox,
};

export const NoData: ImageStackStory = {
	args: {
		data: [],
	},
	play: async ({ canvas }) => {
		await expect(
			canvas.getByText("コンテンツがありません"),
		).toBeInTheDocument();
	},
};

const editableImageStackMeta = {
	component: EditableImageStack,
} satisfies Meta<typeof EditableImageStack>;

type EditableImageStackStory = StoryObj<typeof editableImageStackMeta>;

export const WithDeleteButton: EditableImageStackStory = {
	render: (args) => <EditableImageStack {...args} />,
	args: {
		data: mockData,
		deleteAction: fn(async () => ({ success: true, message: "deleted" })),
	},
	play: async (context) => {
		await expect(
			context.canvas.getAllByRole("button", { name: "削除" }),
		).toHaveLength(mockData.length);
		await openAndCloseLightbox(context);
		await expect(context.args.deleteAction).not.toHaveBeenCalled();
	},
};

export const NamedImage: ImageStackStory = {
	args: { data: [{ ...mockData[0], alt: "Image seeded-image.png" }] },
	play: async ({ canvas }) => {
		await expect(
			canvas.getByRole("img", { name: "Image seeded-image.png" }),
		).toBeVisible();
		await expect(
			canvas.getByRole("button", {
				name: "Open Image seeded-image.png in lightbox",
			}),
		).toBeVisible();
	},
};
