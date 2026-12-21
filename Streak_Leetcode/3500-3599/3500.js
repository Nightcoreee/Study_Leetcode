// Problem: Minimum Cost to Divide Array Into Subarrays
// Time: O(n^2)
// Space: O(n)

var minimumCost = function(nums, cost, k) {
    const n = nums.length
    const prefixNums = new Array(n + 1).fill(0)
    const prefixCost = new Array(n + 1).fill(0)
    const dp = new Array(n + 1).fill(Infinity)

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i]
        prefixCost[i + 1] = prefixCost[i] + cost[i]
    }
    dp[n] = 0

    for (let i = n - 1; i >= 0; --i) {
        for (let j = i; j < n; ++j) {
            dp[i] = Math.min(
                        dp[i], 
                        prefixNums[j + 1] * (prefixCost[j + 1] - prefixCost[i]) 
                        + k * (prefixCost[n] - prefixCost[i]) 
                        + dp[j + 1]
                    )
            }
    }
    return dp[0]
}

console.log(minimumCost([3,1,4], [4,6,6], 1));