// Problem: Minimum Number of Food Buckets to Feed the Hamsters
// Time: O(n)
// Space: O(1)

var minimumBuckets = function(hamsters) {
    let feed = 0
    const s = hamsters.split("")
    for (let i = 0; i < hamsters.length; i++) {
        if (s[i] !== 'H') continue
        if (i > 0 && s[i-1] === 'B') continue

        if (i+1 < hamsters.length && s[i+1] === '.') {
            s[i+1] = 'B'
            feed++
        } else if (i > 0 && s[i-1] === '.') {
            s[i-1] = 'B'
            feed++
        } else {
            return -1
        }
    }
    return feed
}

console.log(minimumBuckets("H..H"));