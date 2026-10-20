export const appConfig = {
  contractAddress: import.meta.env.VITE_CONTRACT_ADDRESS as string | undefined,
  chainId: Number(import.meta.env.VITE_CHAIN_ID || 0),
  rpcUrl: (import.meta.env.VITE_RPC_URL as string | undefined) || "",
  explorerUrl:
    (import.meta.env.VITE_BLOCK_EXPLORER_URL as string | undefined) || "",
};

// Protected routes read through the connected MetaMask BrowserProvider. An RPC URL
// may still be useful for deployment tooling, but it cannot unlock the application.
export const isConfigured = Boolean(
  appConfig.contractAddress && appConfig.chainId,
);
