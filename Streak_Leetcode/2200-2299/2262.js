// Problem: Total Appeal of A String
// Time: O(n)
// Space: O(1)

var appealSum = function(s) {
    const lastPos = new Array(26).fill(-1)
    const n = s.length
    let totalAppeal = 0
    let currCont = 0
    
    for (let i = 0; i < n; i++) {
        const charInx = s.charCodeAt(i) - 97
        currCont += i - lastPos[charInx]
        totalAppeal += currCont
        lastPos[charInx] = i
    }
    return totalAppeal
};

console.log(appealSum("abbca"));