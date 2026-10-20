import { ethers } from "hardhat";
import { writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

async function main() {
  if (!process.env.SEPOLIA_RPC_URL || !process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("SEPOLIA_RPC_URL and DEPLOYER_PRIVATE_KEY are required.");
  }
  const factory = await ethers.getContractFactory("SecureVote");
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  const output = resolve("frontend/src/config/deployments");
  await mkdir(output, { recursive: true });
  await writeFile(
    resolve(output, "sepolia.json"),
    JSON.stringify({ address, chainId: 11155111 }, null, 2),
  );
  console.log(`SecureVote deployed to Sepolia at ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
