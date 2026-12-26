// Problem: Minimum Deletions for At Most K Distinct Characters
// Time: O(n)
// Space: O(1)

var minDeletion = function(s, k) {
    const cnt = new Array(26).fill(0)
    for (const c of s) {
        ++cnt[c.charCodeAt(0) - 97]
    }
    cnt.sort((a,b) => a - b)
    return cnt.slice(0,26 - k).reduce((a,b) => a + b,0)
};

console.log(minDeletion("abc", 2));