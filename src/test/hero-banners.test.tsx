import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WebsiteContentEditor } from "@/components/site/website-content-editor";
import { adminApi } from "@/lib/admin-api";

vi.mock("@/lib/admin-api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/admin-api")>()),
  adminApi: vi.fn(),
}));

afterEach(() => vi.restoreAllMocks());

describe("Hero Banners editor", () => {
  it("deletes only the banner named on its button and preserves another banner's edits", async () => {
    const first = {
      key: "first",
      fields: { title: "Service with dignity", alt: "Current image" },
      hasDraft: 0,
    };
    const second = {
      key: "second",
      fields: { title: "Education", alt: "School activity" },
      hasDraft: 0,
    };
    const api = vi.mocked(adminApi);
    api.mockReset();
    api.mockResolvedValueOnce([first, second]).mockResolvedValueOnce({});
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);

    render(<WebsiteContentEditor section="Hero Banners" onSessionExpired={() => {}} />);
    const remove = await screen.findByRole("button", { name: "Delete Education" });
    expect(screen.queryByLabelText("Image description")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Unsaved title" } });
    fireEvent.click(remove);

    expect(confirm).toHaveBeenCalledWith("Delete “Education” from the homepage?");
    await waitFor(() => expect(remove).not.toBeInTheDocument());
    expect(api).toHaveBeenLastCalledWith("admin/website-content?section=Hero+Banners", "DELETE", {
      key: "second",
    });
    expect(screen.getByRole("button", { name: "Delete Service with dignity" })).toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toHaveValue("Unsaved title");
  });
});
