// Problem: Count Fertile Pyramids in a Land
// Time: O(m x n)
// Space: O(m x n)

var countPyramids = function(grid) {
    const rows = grid.length
    const cols = grid[0].length

    const dp = new Array(rows).fill(0).map(() => Array(cols).fill(0))
    let totalPyramids = 0

    //Đếm tam giác thường
    for (let i = rows - 1; i >= 0; i--) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 0) {
                dp[i][j] = -1
            } else if (i === rows - 1 || j === 0 || j === cols - 1) {
                dp[i][j] = 0
            } else {
                dp[i][j] = Math.min(
                                    dp[i + 1][j - 1], 
                                    dp[i + 1][j],
                                    dp[i + 1][j + 1]
                                    ) + 1
                totalPyramids += dp[i][j]
            }
        }
    }

    // Đếm tam giác ngược
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 0) {
                dp[i][j] = -1
            } else if (i === 0 || j === 0 || j === cols - 1) {
                dp[i][j] = 0
            } else {
                dp[i][j] = Math.min(
                                    dp[i - 1][j - 1], 
                                    dp[i - 1][j],
                                    dp[i - 1][j + 1]
                                    ) + 1
                totalPyramids += dp[i][j]
            }
        }
    }
    return totalPyramids
};

console.log(countPyramids([[0,1,1,0],[1,1,1,1]])) 