require('dotenv').config();
const { ethers } = require('hardhat');

async function main() {
  const name = process.env.NFT_NAME || 'RoyaltyNFT';
  const symbol = process.env.NFT_SYMBOL || 'RYLT';
  const baseURI = process.env.BASE_URI || 'https://example.com/metadata/';
  const maxSupply = Number(process.env.MAX_SUPPLY || '10000');
  const royaltyReceiver = process.env.ROYALTY_RECEIVER || ethers.ZeroAddress;
  const royaltyFeeBps = Number(process.env.ROYALTY_FEE_BPS || '500');

  const RoyaltyNFT = await ethers.getContractFactory('RoyaltyNFT');
  const contract = await RoyaltyNFT.deploy(
    name,
    symbol,
    baseURI,
    maxSupply,
    royaltyReceiver,
    royaltyFeeBps
  );
  await contract.waitForDeployment();

  console.log('RoyaltyNFT deployed at:', await contract.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
