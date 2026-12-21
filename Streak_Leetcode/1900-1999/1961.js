// Problem: Check If String Is a Prefix of Array
// Time: O(n)
// Space: O(1)

var isPrefixString = function(s, words) {
    let storage = new Array()
    let m = 0
    const n = s.length
    for (const w of words) {
        m += w.length

        if (m > n) {
            return false
        }
        storage.push(w)
        if (m === n) {
            return s === storage.join('')
        }
    }
    return false
};

console.log(isPrefixString("iloveleetcode", ["i","love","leetcode","apples"]));