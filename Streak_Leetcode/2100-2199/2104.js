// Problem: Sum of Subarray Ranges
// Time: O(n^2)
// Space: O(1)

//Solution 1
var subArrayRanges = function(nums) {
    const n = nums.length
    let res = 0
    for(let i = 0; i < n; i++) {
        let mx = nums[i], mn = nums[i]
        for(let j = i; j < n; j++) {
            mx = Math.max(mx, nums[j])
            mn = Math.min(mn, nums[j])
            res += mx - mn
        }
    }
    return res
};

//Solution 2
var subArrayRanges = function(nums) {
    const n = nums.length
    
    const sumMax = (nums) => {
        const left = new Array(n)
        const right = new Array(n)
        let st = []
        for(let i = 0; i < n; i++) {
            while(st.length && nums[st[st.length - 1]] <= nums[i]) st.pop()
            left[i] = i - (st.length ? st[st.length - 1] : -1)
            st.push(i)
        }
        st = []
        for (let i = n - 1; i >= 0; i--) {
            while (st.length && nums[st[st.length - 1]] < nums[i]) st.pop()
            right[i] = (st.length ? st[st.length - 1] : n) - i
            st.push(i)
        }
        let total = 0
        for (let i = 0; i < n; i++) total += nums[i] * left[i] * right[i]
        return total
    }
    return sumMax(nums) + sumMax(nums.map(x => -x))
};

console.log(subArrayRanges([1,2,3]));