// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";

contract RoyaltyNFT is ERC721, ERC2981, Ownable {
    uint256 public immutable maxSupply;
    uint256 private _nextTokenId;
    string private _baseTokenURI;

    constructor(
        string memory name_,
        string memory symbol_,
        string memory baseURI_,
        uint256 maxSupply_,
        address royaltyReceiver_,
        uint96 royaltyFeeNumeratorBps_
    ) ERC721(name_, symbol_) Ownable(msg.sender) {
        require(maxSupply_ > 0, "Max supply must be > 0");
        require(royaltyFeeNumeratorBps_ <= 10000, "Royalty too high");
        _baseTokenURI = baseURI_;
        maxSupply = maxSupply_;
        _nextTokenId = 1;
        if (royaltyReceiver_ != address(0) && royaltyFeeNumeratorBps_ > 0) {
            _setDefaultRoyalty(royaltyReceiver_, royaltyFeeNumeratorBps_);
        }
    }

    function setBaseURI(string calldata newBaseURI) external onlyOwner {
        _baseTokenURI = newBaseURI;
    }

    function mintTo(address to, uint256 amount) external onlyOwner {
        require(amount > 0, "Amount must be > 0");
        require(totalSupply() + amount <= maxSupply, "Cap exceeded");
        for (uint256 i = 0; i < amount; i++) {
            uint256 tokenId = _nextTokenId++;
            _safeMint(to, tokenId);
        }
    }

    function totalSupply() public view returns (uint256) {
        return _nextTokenId == 0 ? 0 : (_nextTokenId - 1);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        string memory base = _baseTokenURI;
        return string(abi.encodePacked(base, _toString(tokenId), ".json"));
    }

    function _baseURI() internal view override returns (string memory) {
        return _baseTokenURI;
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC2981)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
