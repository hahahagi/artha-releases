import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PhoneStage } from "../components/PhoneStage";
import { STAGE_TABS } from "../data/stageTabs";

describe("PhoneStage interactive React simulator", () => {
  it("renders interactive Dashboard with dummy RupiahCountUp balance and no static screenshots", async () => {
    const { container } = render(
      <PhoneStage activeTab={STAGE_TABS[0]} theme="light" />,
    );

    expect(screen.getByText("Halo, Artha")).toBeInTheDocument();
    expect(screen.getByText("Saldo Siap Pakai")).toBeInTheDocument();
    await waitFor(
      () => {
        expect(screen.getByText("Rp 3.450.000")).toBeInTheDocument();
      },
      { timeout: 1500 },
    );
    expect(screen.getByText("Tren Pengeluaran")).toBeInTheDocument();
    expect(screen.getByText("Transaksi Terakhir")).toBeInTheDocument();

    const imgs = container.querySelectorAll("img");
    for (const img of imgs) {
      expect(img.getAttribute("src") ?? "").not.toMatch(
        /screenshots\/.*\.jpg/i,
      );
    }
  });

  it("syncs bottom navigation tabs and FAB + with onTabChange callback", async () => {
    const user = userEvent.setup();
    const onTabChange = vi.fn();

    render(
      <PhoneStage
        activeTab={STAGE_TABS[0]}
        theme="light"
        onTabChange={onTabChange}
      />,
    );

    await user.click(screen.getByTestId("phone-nav-transactions"));
    expect(onTabChange).toHaveBeenCalledWith("transactions");

    await user.click(screen.getByTestId("phone-nav-budget"));
    expect(onTabChange).toHaveBeenCalledWith("budget");

    await user.click(screen.getByTestId("phone-nav-wallets"));
    expect(onTabChange).toHaveBeenCalledWith("wallets");

    await user.click(screen.getByTestId("phone-fab-add"));
    expect(onTabChange).toHaveBeenCalledWith("input");
  });

  it("renders all 7 interactive screens cleanly in dark theme without screenshot images", async () => {
    const { rerender, container } = render(
      <PhoneStage activeTab={STAGE_TABS[0]} theme="dark" />,
    );

    expect(screen.getByTestId("stage-phone-stage")).toHaveAttribute(
      "data-theme-mode",
      "dark",
    );

    const expectedChecks: ReadonlyArray<{ id: string; text: string }> = [
      { id: "dashboard", text: "Halo, Artha" },
      { id: "transactions", text: "Riwayat Transaksi" },
      { id: "budget", text: "Budget Bulanan" },
      { id: "notifications", text: "Deteksi Notifikasi (Beta)" },
      { id: "wallets", text: "Daftar Dompet" },
      { id: "input", text: "Catat Transaksi" },
      { id: "debts", text: "Total Utang" },
    ];

    for (const check of expectedChecks) {
      const tab = STAGE_TABS.find((t) => t.id === check.id)!;
      rerender(<PhoneStage activeTab={tab} theme="dark" />);
      await waitFor(() => {
        expect(screen.getByText(check.text)).toBeInTheDocument();
      });
    }

    const imgs = container.querySelectorAll("img");
    for (const img of imgs) {
      expect(img.getAttribute("src") ?? "").not.toMatch(
        /screenshots\/.*\.jpg/i,
      );
    }
  });

  it("runs interactive notification simulation inside Notifikasi screen", async () => {
    const user = userEvent.setup();
    const notificationsTab = STAGE_TABS.find((t) => t.id === "notifications")!;

    render(<PhoneStage activeTab={notificationsTab} theme="light" />);

    const verdict = screen.getByTestId("phone-notification-verdict");
    expect(within(verdict).getByText("Masuk antrean")).toBeInTheDocument();

    await user.click(screen.getByTestId("phone-sim-otp_code"));
    expect(within(verdict).getByText("Ditolak mutlak")).toBeInTheDocument();

    await user.click(screen.getByTestId("phone-sim-promo_cashback"));
    expect(within(verdict).getByText("Disaring")).toBeInTheDocument();

    await user.click(screen.getByTestId("phone-promo-switch"));
    expect(within(verdict).getByText("Masuk antrean")).toBeInTheDocument();
  });

  it("renders Budget Ringkasan donut chart and category breakdown", async () => {
    const user = userEvent.setup();
    const budgetTab = STAGE_TABS.find((t) => t.id === "budget")!;

    render(<PhoneStage activeTab={budgetTab} theme="light" />);

    await user.click(screen.getByRole("button", { name: "Ringkasan" }));

    expect(screen.getByText("Distribusi Pengeluaran")).toBeInTheDocument();
    expect(
      screen.getByText("Total Rp 1.450.000 di Desember 2026"),
    ).toBeInTheDocument();
    expect(screen.getByText("Total Keluar")).toBeInTheDocument();
    expect(screen.getByText("Rp 1,45 jt")).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Grafik distribusi pengeluaran Desember 2026",
      }),
    ).toBeInTheDocument();

    for (const label of [
      "Makan & Minum",
      "Tagihan",
      "Transportasi & Parkir",
      "Kuota Internet",
      "Hiburan",
      "Lainnya",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }

    expect(
      screen.queryByText("Insight Bulanan Offline"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Asisten AI (BYOK)")).not.toBeInTheDocument();
  });

  it("keeps Catat form header, submit button, and wallet pills non-shrinking across modes", async () => {
    const user = userEvent.setup();
    const inputTab = STAGE_TABS.find((t) => t.id === "input")!;

    render(<PhoneStage activeTab={inputTab} theme="light" />);

    const headerWrapper = screen
      .getByText("Catat Transaksi")
      .closest("div")?.parentElement;
    expect(headerWrapper).toHaveClass("shrink-0");

    const walletLabel = screen.getByText("Dompet");
    const walletSection = walletLabel.parentElement!;
    expect(walletSection).toHaveClass("shrink-0");

    const scrollBody = walletSection.parentElement!;
    expect(scrollBody).toHaveClass(
      "flex-1",
      "min-h-0",
      "overflow-y-auto",
      "scrollbar-hidden",
    );

    const walletRow = walletSection.querySelector("div");
    expect(walletRow).toHaveClass(
      "flex",
      "shrink-0",
      "items-center",
      "gap-2",
      "overflow-x-auto",
      "py-0.5",
      "scrollbar-hidden",
    );

    const standardModes = [
      { tab: "Pengeluaran", submit: "Simpan Pengeluaran" },
      { tab: "Pemasukan", submit: "Simpan Pemasukan" },
    ];

    for (const mode of standardModes) {
      await user.click(screen.getByRole("button", { name: mode.tab }));
      expect(screen.getByRole("button", { name: mode.submit })).toHaveClass(
        "shrink-0",
      );

      for (const pill of within(walletRow!).getAllByRole("button")) {
        expect(pill).toHaveClass("shrink-0", "whitespace-nowrap");
      }
    }

    await user.click(screen.getByRole("button", { name: "Transfer" }));
    expect(screen.getByRole("button", { name: "Simpan Transfer" })).toHaveClass(
      "shrink-0",
    );
  });

  it("shows Dari/Ke wallet swap and admin fee without Kategori in Catat Transfer mode", async () => {
    const user = userEvent.setup();
    const inputTab = STAGE_TABS.find((t) => t.id === "input")!;

    render(<PhoneStage activeTab={inputTab} theme="light" />);

    await user.click(screen.getByRole("button", { name: "Transfer" }));

    expect(screen.queryByText("Kategori")).not.toBeInTheDocument();
    expect(screen.queryByText("Dompet")).not.toBeInTheDocument();
    expect(screen.getByText("Dari: Tunai")).toBeInTheDocument();
    expect(screen.getByText("Ke: Mandiri")).toBeInTheDocument();
    expect(screen.getByText("Biaya Admin (opsional)")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Tukar dompet asal dan tujuan" }),
    );

    expect(screen.getByText("Dari: Mandiri")).toBeInTheDocument();
    expect(screen.getByText("Ke: Tunai")).toBeInTheDocument();
  });
});
