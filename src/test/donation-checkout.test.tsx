import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, it, vi } from "vitest";
import { DonationCheckout } from "../components/site/donation-checkout";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function setup(ready: boolean) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ ready, cycles: ready ? 12 : 0, test: true }));
  vi.stubGlobal("fetch", request);
  render(
    <QueryClientProvider client={client}>
      <DonationCheckout />
    </QueryClientProvider>,
  );
  return request;
}
it("shows bank fallback without payment credentials", async () => {
  setup(false);
  expect(await screen.findByText(/Online payments are unavailable/)).toBeInTheDocument();
  expect(screen.queryByRole("checkbox")).toBeNull();
});
it("requires fresh consent when switching to monthly and downloads only after verification", async () => {
  const request = setup(true);
  const open = vi.fn();
  let callback: (result: Record<string, string>) => void = () => {};
  vi.stubGlobal(
    "Razorpay",
    class {
      constructor(options: { handler: typeof callback }) {
        callback = options.handler;
      }
      open = open;
    },
  );
  const url = class extends URL {
    static override createObjectURL() {
      return "blob:receipt";
    }
    static override revokeObjectURL() {}
  };
  vi.stubGlobal("URL", url);
  fireEvent.click(await screen.findByRole("button", { name: "One-time donation" }));
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "₹99 monthly" }));
  expect(screen.getByRole("checkbox")).not.toBeChecked();
  fireEvent.change(screen.getByLabelText("Full name for receipt"), {
    target: { value: "Test Donor" },
  });
  fireEvent.change(screen.getByLabelText("Email for receipt"), {
    target: { value: "donor@example.com" },
  });
  fireEvent.click(screen.getByRole("checkbox"));
  request.mockResolvedValueOnce(Response.json({ id: "sub_Test", proof: "mock", key: "public" }));
  fireEvent.click(screen.getByRole("button", { name: /Continue with/ }));
  await waitFor(() => expect(open).toHaveBeenCalledOnce());
  expect(screen.queryByRole("link")).toBeNull();
  request.mockResolvedValueOnce(new Response("pending", { status: 409 }));
  callback({ razorpay_payment_id: "pay_Test", razorpay_signature: "mock" });
  const retry = await screen.findByText("Retry verification");
  expect(screen.queryByRole("link")).toBeNull();
  request.mockResolvedValueOnce(
    new Response("%PDF", { headers: { "Content-Type": "application/pdf" } }),
  );
  fireEvent.click(retry);
  expect(await screen.findByRole("link")).toHaveAttribute("download", "SK-pay_Test.pdf");
});
