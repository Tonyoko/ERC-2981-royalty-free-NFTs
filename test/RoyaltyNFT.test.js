const { expect } = require('chai');
const { ethers } = require('hardhat');

async function deployFixture() {
  const [owner, user, royaltyReceiver] = await ethers.getSigners();
  const RoyaltyNFT = await ethers.getContractFactory('RoyaltyNFT');
  const contract = await RoyaltyNFT.deploy(
    'RoyaltyNFT',
    'RYLT',
    'https://example.com/metadata/',
    2,
    royaltyReceiver.address,
    500
  );
  await contract.waitForDeployment();
  return { contract, owner, user, royaltyReceiver };
}

describe('RoyaltyNFT', function () {
  it('mints up to cap and then reverts', async function () {
    const { contract, owner, user } = await deployFixture();
    await expect(contract.connect(owner).mintTo(user.address, 1)).to.not.be.reverted;
    await expect(contract.connect(owner).mintTo(user.address, 1)).to.not.be.reverted;
    await expect(contract.connect(owner).mintTo(user.address, 1)).to.be.revertedWith('Cap exceeded');
    expect(await contract.totalSupply()).to.equal(2);
  });

  it('returns correct tokenURI', async function () {
    const { contract, owner, user } = await deployFixture();
    await contract.connect(owner).mintTo(user.address, 1);
    expect(await contract.tokenURI(1)).to.equal('https://example.com/metadata/1.json');
  });

  it('exposes ERC-2981 royalty info', async function () {
    const { contract, owner, user, royaltyReceiver } = await deployFixture();
    await contract.connect(owner).mintTo(user.address, 1);
    const salePrice = ethers.parseEther('1');
    const [receiver, amount] = await contract.royaltyInfo(1, salePrice);
    expect(receiver).to.equal(royaltyReceiver.address);
    // 5% от 1 ETH = 0.05 ETH
    expect(amount).to.equal(salePrice * 5n / 100n);
  });
});
