// Problem: Replace Elements in an Array
// Time: O(n)
// Space: O(1)

var arrayChange = function (nums, operations) {
    const pos = new Map();
    for (let i = 0; i < nums.length; i++) {
        pos.set(nums[i], i);
    }

    for (const [a, b] of operations) {
        const idx = pos.get(a);
        nums[idx] = b;
        pos.set(b, idx);
        pos.delete(a);
    }

    return nums;
};

console.log(arrayChange([1,2,4,6], [[1,3],[4,7],[6,1]]));