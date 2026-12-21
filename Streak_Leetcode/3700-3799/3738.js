// Problem: Longest Non-Decreasing Subarray After Replacing at Most One Element
// Time: 
// Space:

var longestSubarray = function(nums){
    const n = nums.length
    
    const ascRun = new Array(n).fill(1)
    const descRun = new Array(n).fill(1)

    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            ascRun[i] = ascRun[i - 1] + 1
        }
    }

    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            descRun[i] = descRun[i + 1] + 1
        }
    }

    let ans = Math.max(...ascRun)

    for (let i = 0; i < n; i++) {
        const leftRun = i - 1 < 0 ? 0 : ascRun[i - 1]
        const rightRun = i + 1 >= n ? 0 : descRun[i + 1]

        if (i - 1 >= 0 && i + 1 < n && nums[i - 1] > nums[i + 1]) {
            ans = Math.max(ans, Math.max(leftRun, rightRun) + 1)
        } else {
            ans = Math.max(ans, leftRun + rightRun + 1)
        }
    }
    return ans
}

console.log(longestSubarray([1,2,3,1,2]));