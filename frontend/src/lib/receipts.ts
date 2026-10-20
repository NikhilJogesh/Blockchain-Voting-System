export type VoteReceipt = {
  electionId: string;
  walletAddress: string;
  candidateId: string;
  secret: string;
  commitment: string;
  createdAt: string;
};

const key = (electionId: string, wallet: string) =>
  `securevote:receipt:${electionId}:${wallet.toLowerCase()}`;

export function saveReceipt(receipt: VoteReceipt) {
  localStorage.setItem(
    key(receipt.electionId, receipt.walletAddress),
    JSON.stringify(receipt),
  );
}

export function loadReceipt(
  electionId: string,
  wallet: string,
): VoteReceipt | null {
  const value = localStorage.getItem(key(electionId, wallet));
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as VoteReceipt;
    if (!parsed.secret || !parsed.commitment || !parsed.walletAddress)
      return null;
    return parsed;
  } catch {
    return null;
  }
}

export function downloadReceipt(receipt: VoteReceipt) {
  const blob = new Blob([JSON.stringify(receipt, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `securevote-receipt-${receipt.electionId}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}
