// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

import "../library/Intervals.sol";
import "../interfaces/IDCADataStructures.sol";

contract TestIntervalsCaller {
    function getIntervalLength(IDCADataStructures.Interval interval_) public pure returns (uint256) {
        return Intervals.getIntervalLength(interval_);
    }

    function secondsLeftTillWindow(IDCADataStructures.Interval interval_, uint256 lastExecution_) public view returns (uint256) {
        return Intervals.secondsLeftTillWindow(interval_, lastExecution_);
    }

    function isInWindow(IDCADataStructures.Interval interval_, uint256 lastExecution_) public view returns (bool) {
        return Intervals.isInWindow(interval_, lastExecution_);
    }

    function getIntervalLengthByUint(uint256 i) public pure returns (uint256) {
        return Intervals.getIntervalLength(IDCADataStructures.Interval(i));
    }
}
