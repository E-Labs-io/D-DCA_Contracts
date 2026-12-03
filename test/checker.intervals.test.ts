import { expect } from "chai";
import { ethers } from "hardhat";

describe("Intervals library via TestIntervalsCaller", function () {
  it("returns expected lengths for all defined intervals", async function () {
    const Factory = await ethers.getContractFactory("TestIntervalsCaller");
    const f = await Factory.deploy();
    await f.deployed();

    // Expected values in seconds
    const expected = [
      60, // TestIntervalOneMin
      60 * 5, // TestIntervalFiveMins
      24 * 60 * 60, // OneDay
      2 * 24 * 60 * 60, // TwoDays
      3 * 24 * 60 * 60, // ThreeDays
      7 * 24 * 60 * 60, // OneWeek
      2 * 7 * 24 * 60 * 60, // TwoWeeks
      4 * 7 * 24 * 60 * 60, // OneMonth (defined as 4 weeks)
    ];

    for (let i = 0; i < expected.length; i++) {
      const got = await f.getIntervalLengthByUint(i);
      expect(got).to.equal(expected[i]);
    }
  });

  it("reverts for invalid interval values", async function () {
    const Factory = await ethers.getContractFactory("TestIntervalsCaller");
    const f = await Factory.deploy();
    await f.deployed();

    await expect(f.getIntervalLengthByUint(999)).to.be.revertedWith("DCAStrategy : Invalid interval");
  });

  it("secondsLeftTillWindow returns positive value when next window in future and zero when past", async function () {
    const Factory = await ethers.getContractFactory("TestIntervalsCaller");
    const f = await Factory.deploy();
    await f.deployed();

    const block = await ethers.provider.getBlock("latest");
    const now = block.timestamp;

    // For TestIntervalOneMin (60s)
    const lastExecRecently = now - 10; // intervalEnd = now + 50
    const left = await f.secondsLeftTillWindow(0 /* enum */, lastExecRecently);
    expect(left).to.equal(50);

    // If last execution was long in the past, secondsLeftTillWindow should be 0
    const lastExecOld = now - 120; // intervalEnd = now - 60
    const left2 = await f.secondsLeftTillWindow(0 /* enum */, lastExecOld);
    expect(left2).to.equal(0);

    // isInWindow should reflect secondsLeft == 0
    const inWindowOld = await f.isInWindow(0 /* enum */, lastExecOld);
    expect(inWindowOld).to.equal(true);
    const inWindowSoon = await f.isInWindow(0 /* enum */, lastExecRecently);
    expect(inWindowSoon).to.equal(false);
  });
});
