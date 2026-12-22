/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToMakeFair = function (nums) {
  let totalEven = 0;
  let totalOdd = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i % 2 === 0) {
      totalEven += nums[i];
    } else {
      totalOdd += nums[i];
    }
  }

  let leftEven = 0;
  let leftOdd = 0;
  let fairCount = 0;

  for (let i = 0; i < nums.length; i++) {
    // Convert totalEven / totalOdd into right-side sums after removing index i
    if (i % 2 === 0) {
      totalEven -= nums[i];
    } else {
      totalOdd -= nums[i];
    }

    // Elements after i swap even/odd parity
    const newEvenSum = leftEven + totalOdd;
    const newOddSum = leftOdd + totalEven;

    if (newEvenSum === newOddSum) {
      fairCount++;
    }

    // Move nums[i] into left-side sums for subsequent indices
    if (i % 2 === 0) {
      leftEven += nums[i];
    } else {
      leftOdd += nums[i];
    }
  }

  return fairCount;
};