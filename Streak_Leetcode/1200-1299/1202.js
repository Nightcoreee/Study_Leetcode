// Problem: Smallest String With Swaps
// Time: O(nlogn)
// Space: O(n)

var smallestStringWithSwaps = function (s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);

    const find = (x) => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };

    for (const [a, b] of pairs) {
        parent[find(a)] = find(b);
    }

    const groups = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
        groups[find(i)].push(s[i]);
    }

    // Sort giảm dần để dùng pop() lấy ký tự nhỏ nhất
    for (const chars of groups) {
        chars.sort().reverse();
    }

    const result = new Array(n);
    for (let i = 0; i < n; i++) {
        result[i] = groups[find(i)].pop();
    }

    return result.join('');
};