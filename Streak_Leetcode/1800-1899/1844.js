// Problem: Replace All Digits with Characters
// Time: O(n)
// Space: O(1)

var replaceDigits = function(s) {
    const n = s.length;
    const resArr = [...s];

    for (let i = 1; i < n; i += 2) {
        const prevCharCode = resArr[i-1].charCodeAt(0);
        const shiftAmount = Number(resArr[i]);
        const newCharCode = prevCharCode + shiftAmount;
        resArr[i] = String.fromCharCode(newCharCode);
    }
    return resArr.join('');
};

console.log(replaceDigits("a1c1e1"));