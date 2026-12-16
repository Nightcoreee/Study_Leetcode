// Problem: Find All Groups of Farmland
// Time: O(m x n)
// Space: O(m x n)

var findFarmland = function(land) {
    const res = []
    const rows = land.length
    const cols = land[0].length

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (land[row][col] === 0) {
                continue
            }

            if (col > 0 && land[row][col - 1] === 1) {
                continue
            }

            if (row > 0 && land[row - 1][col] === 1) {
                continue
            }

          
            let bottomRow = row;
            let rightCol = col;
            
            while (bottomRow + 1 < rows && land[bottomRow + 1][col] === 1) {
                bottomRow++;
            }
            
            while (rightCol + 1 < cols && land[bottomRow][rightCol + 1] === 1) {
                rightCol++;
            }
            
            res.push([row, col, bottomRow, rightCol]);
            }
        }
        return res;
};

console.log(findFarmland([[1,0,0],[0,1,1],[0,1,1]])); 