require('dotenv').config();
const { ethers } = require('hardhat');

async function main() {
  const address = process.env.CONTRACT_ADDRESS;
  const to = process.env.MINT_TO;
  const amount = Number(process.env.MINT_AMOUNT || '1');
  if (!address || !to) throw new Error('Missing CONTRACT_ADDRESS or MINT_TO');

  const RoyaltyNFT = await ethers.getContractFactory('RoyaltyNFT');
  const contract = RoyaltyNFT.attach(address);

  const tx = await contract.mintTo(to, amount);
  const receipt = await tx.wait();
  console.log('Minted', amount, 'to', to, 'tx:', receipt.hash);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
