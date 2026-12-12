// Problem: Process Restricted Friend Requests
// Time: O((m + r) * α(n))
// Space: O(n)

var friendRequests = function (n, restrictions, requests) {
  const parent = Array.from({ length: n }, (_, i) => i);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path compression
      x = parent[x];
    }
    return x;
  };

  const result = [];

  for (const [u, v] of requests) {
    const pu = find(u);
    const pv = find(v);

    if (pu === pv) {
      result.push(true);
      continue;
    }

    let ok = true;
    for (const [x, y] of restrictions) {
      const px = find(x);
      const py = find(y);
      if ((px === pu && py === pv) || (px === pv && py === pu)) {
        ok = false;
        break;
      }
    }

    if (ok) parent[pu] = pv; // union
    result.push(ok);
  }

  return result;
};

console.log(friendRequests(3, [[0,1]], [[0,2],[2,1]]));