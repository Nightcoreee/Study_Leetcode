// Problem: Ugly Number III
// Time: O(log(max(a, b, c) * n))
// Space: O(1)

var nthUglyNumber = function(n, a, b, c) {
    function gcd(x, y) {
        return y === 0 ? x : gcd(y, x % y);
    }
    function lcm(x, y) {
        return x * y / gcd(x, y);
    }
    function count(x) {
        let ab = lcm(a, b);
        let ac = lcm(a, c);
        let bc = lcm(b, c);
        let abc = lcm(ab, c);
        return Math.floor(x / a) + Math.floor(x / b) + Math.floor(x / c)
            - Math.floor(x / ab) - Math.floor(x / ac) - Math.floor(x / bc)
            + Math.floor(x / abc);
    }
    let left = 1, right = 2e9;
    while (left < right) {
        let mid = Math.floor((left + right) / 2);
        if (count(mid) < n) left = mid + 1;
        else right = mid;
    }
    return left;
};

console.log(nthUglyNumber(3, 2, 3, 5));