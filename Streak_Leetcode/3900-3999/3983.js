// Problem: Replace Elements in an Array
// Time: O(n)
// Space: O(1)

var canMakeSubsequence = function(s, t) {
    const m = s.length;
    const n = t.length;
    let i0 = 0, i1 = 0;

    for (let j = 0; j < n; j++) {
        if (i1 < m && s[i1] === t[j]) {
            i1 += 1;
        }
        i1 = Math.max(i1, Math.min(i0 + 1, m));

        if (i0 < m && s[i0] === t[j]) {
            i0 += 1;
        }
    }
    return i1 >= m;
};

console.log(canMakeSubsequence("cat", "chat"));