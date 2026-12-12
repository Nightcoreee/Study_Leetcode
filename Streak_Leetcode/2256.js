// Problem: Minimum Average Difference
// Time: O(n)
// Space: O(1)

var minimumAverageDifference = function(nums) {
    let total_sum = 0;
    const n = nums.length;
    let left_sum = 0;
    let minDiff = Infinity;
    let ans = 0;
    let total = 0;
    for (const x of nums) total += x;


    for (let i = 0; i < n; i++) {
        left_sum += nums[i]
        const right_sum = total - left_sum;

        const leftAvg = Math.floor(left_sum / (i+1));
        const rightAvg = (i === n-1) ? 0 : Math.floor(right_sum / (n-i-1));

        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
            minDiff = diff;
            ans = i;
        }
    }
    return ans;
};

console.log(minimumAverageDifference([2,5,3,9,5,3]));