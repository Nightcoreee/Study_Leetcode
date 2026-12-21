// Problem: Check if an Original String Exists Given Two Encoded Strings
// Time: O(n1 * n2 * 3)
// Space: O(n1 * n2 * 3)

var possiblyEquals = function(s1, s2) {
    const n1 = s1.length, n2 = s2.length
    const dp = Array.from({length: n1 + 1}, () => Array.from({length: n2 + 1}, () => new Set()))
    dp[0][0].add(0)

    for (let i = 0; i <= n1; i++) {
        for (let j = 0; j <= n2; j++) {
            for (const delta of dp[i][j]) {
                //case 1: s1[i] is a digit
                if (delta <= 0) {
                    let wildcard = 0
                    for (let nextPos = i; nextPos < Math.min(n1, i + 3) && isDigit(s1[nextPos]); nextPos++) {
                            wildcard = wildcard * 10 + parseInt(s1[nextPos])
                            dp[nextPos + 1][j].add(delta + wildcard)
                    }
                }

                //case 2: s2[j] is a digit
                if (delta >= 0) {
                    let wildcard = 0
                    for (let nextPos = j; nextPos < Math.min(n2, j + 3) && isDigit(s2[nextPos]); nextPos++) {
                            wildcard = wildcard * 10 + parseInt(s2[nextPos])
                            dp[i][nextPos + 1].add(delta - wildcard)
                    }
                }

                //case 3: s1[i] and s2[j] are both letters
                if (i < n1 && delta < 0 && !isDigit(s1[i])) {
                    dp[i + 1][j].add(delta + 1)
                }

                //case 4: s1[i] and s2[j] are both letters
                if (j < n2 && delta > 0 && !isDigit(s2[j])) {
                    dp[i][j + 1].add(delta - 1)
                }

                //case 5: s1[i] and s2[j] are both letters
                if (i < n1 && j < n2 && delta === 0 && s1[i] === s2[j]) {
                    dp[i + 1][j + 1].add(0)
                }
            }
        }
    } 
    return dp[n1][n2].has(0)  
}
function isDigit(ch) {
    return ch >= '0' && ch <= '9'
}

// console.log(possiblyEquals("internationalization", "i18n"));
console.log(possiblyEquals("a5b", "c5b"));