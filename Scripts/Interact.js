const { ethers } = require("hardhat");
async function main() {
const contractAddress = "0xe3Ff961892b50Dc78c46f6713365146d04b93D5f";
const HelloCore = await ethers.getContractAt("HelloCore",
contractAddress);
console.log("Message:", await HelloCore.message());
const tx = await HelloCore.setMessage("Core is awesome!");
await tx.wait();
console.log("Updated message:", await HelloCore.message());
}
main().catch((error) => {
console.error(error);
process.exitCode = 1;
});