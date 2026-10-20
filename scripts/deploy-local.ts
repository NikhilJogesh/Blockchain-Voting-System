import { ethers } from "hardhat";
import { writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

async function main() {
  const factory = await ethers.getContractFactory("SecureVote");
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  const output = resolve("frontend/src/config/deployments");
  await mkdir(output, { recursive: true });
  await writeFile(
    resolve(output, "localhost.json"),
    JSON.stringify({ address, chainId: 31337 }, null, 2),
  );
  console.log(`SecureVote deployed to ${address}`);
  console.log("Set VITE_CONTRACT_ADDRESS to this address for the frontend.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
