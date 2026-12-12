// Problem: Maximum Product of Three Elements After One Replacement
// Time: O(n)
// Space: O(1)

var maximumProduct = function(nums) {
    let firstlargestNum = 0;
    let secondlargestNum = 0;

    for (const val of nums) {
        let magnitude = Math.abs(val);
        if (magnitude > firstlargestNum) {
            secondlargestNum = firstlargestNum;
            firstlargestNum = magnitude;
        } else if (magnitude > secondlargestNum) {
            secondlargestNum = magnitude;
        }
    }
    return firstlargestNum * secondlargestNum * 100000;
}

console.log(maximumProduct([-5,7,0]));