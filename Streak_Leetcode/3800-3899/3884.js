// Problem: First Matching Character From Both Ends
// Time: O(n)
// Space: O(1)

var firstMatchingIndex = function(s) {
    let left = 0;
    let right = s.length - 1;
    while (left <= right) {
        if (s[left] === s[right]) {
            return left;
        } else {
            left++;
            right--;
        }
    }
    return -1;  
}
console.log(firstMatchingIndex("abcdeca"));