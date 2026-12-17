import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, it, vi } from "vitest";
import { DonorPortal } from "../components/site/donor-portal";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "");
  vi.unstubAllGlobals();
});
it("shows login from the navbar without a saved browser preference", async () => {
  window.history.replaceState({ donorEntry: true }, "");
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ account: null, emailReady: true })),
  );
  render(<DonorPortal />);
  expect(await screen.findByRole("heading", { name: "Donor login" })).toBeInTheDocument();
  expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  expect(screen.queryByLabelText("Full name")).toBeNull();
});
it("logs in directly with a password when email service is offline", async () => {
  window.history.replaceState({ donorEntry: true }, "");
  let authenticated = false;
  const calls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      calls.push(url);
      if (url.endsWith("/login")) authenticated = true;
      return Response.json({
        account: authenticated ? { name: "Donor", email: "test@example.org" } : null,
        emailReady: false,
        payments: [],
        subscriptions: [],
      });
    }),
  );
  render(<DonorPortal />);
  fireEvent.change(await screen.findByLabelText("Email address"), {
    target: { value: "test@example.org" },
  });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: crypto.randomUUID() } });
  fireEvent.click(screen.getByRole("button", { name: "Log in" }));
  expect(await screen.findByRole("heading", { name: "Overview" })).toBeInTheDocument();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(calls.some((url) => url.endsWith("/request"))).toBe(false);
});
it("opens login from the navbar for a registered donor, including after logout", async () => {
  window.history.replaceState({ donorEntry: true }, "");
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: store.get.bind(store), setItem: store.set.bind(store) });
  let account: { name: string; email: string } | null = {
    name: "Donor",
    email: "test@example.org",
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json({ account, emailReady: true, payments: [], subscriptions: [] }),
    ),
  );
  const first = render(<DonorPortal />);
  expect(await screen.findByRole("heading", { name: "Donor login" })).toBeInTheDocument();
  expect(screen.queryByLabelText("Full name")).toBeNull();
  first.unmount();
  account = null;
  render(<DonorPortal />);
  expect(await screen.findByRole("heading", { name: "Donor login" })).toBeInTheDocument();
  fireEvent.click(screen.getByText("Register"));
  expect(screen.getByLabelText("Full name")).toBeInTheDocument();
});
it("opens checkout for a returning donor, shows their history and reopens on demand", async () => {
  const account = { name: "Test Donor", email: "test@example.org" };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) =>
      Response.json(
        url.endsWith("/config")
          ? { ready: true, cycles: 12 }
          : {
              account,
              payments: [
                {
                  reference: "pay_A",
                  amount: 9900,
                  status: "captured",
                  paidAt: "2026-10-10",
                  monthly: 1,
                },
              ],
              subscriptions: [],
            },
      ),
    ),
  );
  render(
    <QueryClientProvider client={new QueryClient()}>
      <DonorPortal />
    </QueryClientProvider>,
  );
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
  expect(await screen.findByDisplayValue(account.email)).toHaveAttribute("readonly");
  fireEvent.click(screen.getByText("View donation history"));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByText("pay_A")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Donation History" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Memberships" }));
  expect(screen.getByText("You have no monthly memberships yet.")).toBeInTheDocument();
  expect(screen.queryByText("pay_A")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "My Profile" }));
  expect(screen.getByText(account.email)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Overview" }));
  expect(screen.getByText("Recent donations")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Donation History" }));
  expect(screen.getByText("pay_A")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Logout" })).toBeInTheDocument();
  fireEvent.click(screen.getByText("Donate Now"));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});
it("hides bank transfer and preview on the registration form", async () => {
  const fetchMock = vi.fn(async () => Response.json({ account: null, emailReady: false }));
  vi.stubGlobal("fetch", fetchMock);
  render(<DonorPortal bankTransfer={<span>Direct Bank Transfer</span>} />);
  expect(await screen.findByRole("heading", { name: "Donor registration" })).toBeInTheDocument();
  expect(screen.getByLabelText("Full name")).toBeInTheDocument();
  expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  fireEvent.click(screen.getByText("Log in"));
  expect(screen.queryByLabelText("Full name")).toBeNull();
  fireEvent.click(screen.getByText("Register"));
  expect(screen.queryByText("Preview donor dashboard")).toBeNull();
  expect(screen.queryByText("Direct Bank Transfer")).toBeNull();
  expect(
    fetchMock.mock.calls.every((args) => String(Array.from(args)[0]).endsWith("/dashboard")),
  ).toBe(true);
});
