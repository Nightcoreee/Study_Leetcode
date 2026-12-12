// Problem: Sort Items by Groups Respecting Dependencies
// Time: O(n + m + E)
// Space: O(n + m + E)

var sortItems = function (n, m, group, beforeItems) {
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = m++;
    }

    const itemAdj = Array.from({ length: n }, () => []);
    const itemIn = new Array(n).fill(0);
    const groupAdj = Array.from({ length: m }, () => []);
    const groupIn = new Array(m).fill(0);

    for (let i = 0; i < n; i++) {
        for (const prev of beforeItems[i]) {
        itemAdj[prev].push(i);
        itemIn[i]++;
        if (group[prev] !== group[i]) {
            groupAdj[group[prev]].push(group[i]);
            groupIn[group[i]]++;
        }
        }
    }

    const topo = (size, adj, indeg) => {
        const queue = [];
        for (let i = 0; i < size; i++) if (indeg[i] === 0) queue.push(i);
        const order = [];
        for (let head = 0; head < queue.length; head++) {
        const u = queue[head];
        order.push(u);
        for (const v of adj[u]) {
            if (--indeg[v] === 0) queue.push(v);
        }
        }
        return order.length === size ? order : [];
    };

    const itemOrder = topo(n, itemAdj, itemIn);
    const groupOrder = topo(m, groupAdj, groupIn);
    if (itemOrder.length === 0 || groupOrder.length === 0) return [];

    const buckets = Array.from({ length: m }, () => []);
    for (const item of itemOrder) buckets[group[item]].push(item);

    const res = [];
    for (const g of groupOrder) res.push(...buckets[g]);
    return res;
};

console.log(sortItems(8, 2, [-1,-1,1,0,0,1,0,-1], [[],[6],[5],[6],[3,6],[],[],[]] ));