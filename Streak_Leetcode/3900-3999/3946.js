// Problem: Maximum Number of Items From Sale I
// Time: O(n^2)
// Spcae: O(n)

var maximumSaleItems = function(items, budget) {
    const n = items.length;

    let cnt = new Array(n).fill(0);
    for(let i = 0; i < n; i++) {
        const fi = items[i][0];
        for(let j = 0; j < n; j++) {
            if(items[j][0] % fi === 0) cnt[i]++;
        }
    }

    let mn = Infinity;
    for(const [, price] of items) mn = Math.min(mn, price);

    const f = new Array(budget + 1).fill(0);
    for(let i = 0; i < n; i++) {
        const cost = items[i][1];
        const val = cnt[i];
        for(let b = budget; b >= cost; b--) {
            f[b] = Math.max(f[b], f[b - cost] + val);
        }
    }

    let ans = 0;
    for(let i = 0; i <= budget; i++) {
        ans = Math.max(ans, f[i] + Math.floor((budget - i) / mn));
    }
    return ans;
};

console.log(maximumSaleItems([[6,2],[2,6],[3,4]], 9));