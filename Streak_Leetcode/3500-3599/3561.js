// Problem: Resulting String After Adjacent Removals
// Time: O(n)
// Space: O(n)

var resultingString = function(s) {
    const stack = new Array();
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (stack.length > 0) {
            const diff = Math.abs(stack[stack.length - 1].charCodeAt(0) -ch.charCodeAt(0));
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(ch);
    }
    return stack.join("");
};

console.log(resultingString("zadb"));