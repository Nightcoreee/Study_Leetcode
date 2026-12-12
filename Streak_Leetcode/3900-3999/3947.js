// Problem: Maximum Number of Items From Sale II
// Time: O(n)
// Space: O(n)

var maximumSaleItems = function(items, budget) {
    const n = items.length;
    const cntF = new Array(n + 1).fill(0);
    for (const [f] of items) cntF[f]++;

    const M = new Array(n + 1).fill(0);
    for (let f = 1; f <= n; f++) {
        for (let m = f; m <= n; m += f) M[f] += cntF[m];
    }

    let mn = Infinity;
    for (const [, p] of items) mn = Math.min(mn, p);

    const order = [...items].sort((a, b) => a[1] - b[1]);

    let R = budget, ans = 0;
    for (const [f, p] of order) {
        if (p >= 2 * mn) break;
        const d = M[f] - 1;
        const t = Math.min(d, Math.floor(R / p));
        R -= t * p;
        ans += 2 * t;
    }
    return ans + Math.floor(R / mn);
};

console.log(maximumSaleItems([[1,6],[2,4],[3,5]], 19));