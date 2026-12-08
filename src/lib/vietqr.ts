import { BankConfig } from "@/types";
import { removeVietnameseDiacritics } from "@/lib/utils";

export interface SupportedBank {
  id: string; // ShortName chuẩn img.vietqr.io
  bin: string;
  name: string;
}

export const SUPPORTED_BANKS: SupportedBank[] = [
  { id: "MB", bin: "970422", name: "MB Bank (Ngân hàng Quân đội)" },
  { id: "VCB", bin: "970436", name: "Vietcombank" },
  { id: "TCB", bin: "970407", name: "Techcombank" },
  { id: "ACB", bin: "970416", name: "ACB (Á Châu)" },
  { id: "VPB", bin: "970432", name: "VPBank" },
  { id: "TPB", bin: "970423", name: "TPBank" },
  { id: "BIDV", bin: "970418", name: "BIDV" },
  { id: "ICB", bin: "970415", name: "VietinBank" },
];

export function normalizeAccountName(name: string): string {
  return removeVietnameseDiacritics(name)
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeAddInfo(info: string): string {
  return removeVietnameseDiacritics(info)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 25);
}

export function calculatePayableAmount(
  price: number,
  depositPercent: number
): number {
  const safePrice = Math.max(0, Number.isFinite(price) ? price : 0);
  const safePercent = Math.min(100, Math.max(1, depositPercent || 100));
  return Math.round((safePrice * safePercent) / 100);
}

export interface VietQRParams extends BankConfig {
  amount: number;
  addInfo: string;
}

/**
 * Build dynamic VietQR image URL using Napas 247 format:
 * https://img.vietqr.io/image/{BANK_ID}-{ACCOUNT_NO}-compact2.png?amount={AMOUNT}&addInfo={ORDER_CODE}&accountName={ACCOUNT_NAME}
 */
export function buildVietQRUrl({
  bankId,
  accountNo,
  accountName,
  amount,
  addInfo,
}: VietQRParams): string {
  const safeBankId = encodeURIComponent(bankId.trim() || "MB");
  const safeAccountNo = encodeURIComponent(
    accountNo.replace(/\s+/g, "").trim()
  );
  const safeAmount = Math.max(1000, Math.round(amount));
  const cleanInfo = sanitizeAddInfo(addInfo);
  const cleanAccountName = normalizeAccountName(accountName);

  const query = new URLSearchParams({
    amount: String(safeAmount),
    addInfo: cleanInfo,
    accountName: cleanAccountName,
  });

  return `https://img.vietqr.io/image/${safeBankId}-${safeAccountNo}-compact2.png?${query.toString()}`;
}

export function getBankDisplayName(bankId: string): string {
  const found = SUPPORTED_BANKS.find(
    (b) => b.id.toUpperCase() === bankId.toUpperCase() || b.bin === bankId
  );
  return found ? found.name : bankId;
}
