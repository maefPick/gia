// sudoku.js

function generateEmptyGrid() {
    return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function isSafe(grid, row, col, num) {
    for (let x = 0; x < 9; x++) {
        if (grid[row][x] === num || grid[x][col] === num) return false;
    }
    const startRow = row - row % 3, startCol = col - col % 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[i + startRow][j + startCol] === num) return false;
        }
    }
    return true;
}

function solveSudoku(grid) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isSafe(grid, row, col, num)) {
                        grid[row][col] = num;
                        if (solveSudoku(grid)) return true;
                        grid[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function copyGrid(grid) {
    return grid.map(row => row.slice());
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function fillDiagonalBlocks(grid) {
    for (let k = 0; k < 9; k += 3) {
        let nums = shuffle([1,2,3,4,5,6,7,8,9]);
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                grid[k+i][k+j] = nums[i*3+j];
            }
        }
    }
}

function fillGrid(grid) {
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            if (grid[i][j] === 0) {
                let nums = shuffle([1,2,3,4,5,6,7,8,9]);
                for (let num of nums) {
                    if (isSafe(grid, i, j, num)) {
                        grid[i][j] = num;
                        if (fillGrid(grid)) return true;
                        grid[i][j] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function removeCells(grid, clues = 30) {
    let attempts = 81 - clues;
    while (attempts > 0) {
        let row = Math.floor(Math.random() * 9);
        let col = Math.floor(Math.random() * 9);
        if (grid[row][col] !== 0) {
            let backup = grid[row][col];
            grid[row][col] = 0;
            let gridCopy = copyGrid(grid);
            if (!solveSudoku(gridCopy)) {
                grid[row][col] = backup;
            } else {
                attempts--;
            }
        }
    }
}

function generateSudoku(clues = 30) {
    let grid = generateEmptyGrid();
    fillDiagonalBlocks(grid);
    fillGrid(grid);
    let solution = copyGrid(grid);
    removeCells(grid, clues);
    return { puzzle: grid, solution };
}

function renderGrid(grid, readOnly = false) {
    const container = document.getElementById('sudoku-grid');
    container.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = 1;
            input.className = 'sudoku-cell';
            if (grid[i][j] !== 0) {
                input.value = grid[i][j];
                input.disabled = true;
            }
            container.appendChild(input);
        }
    }
}

let sudokuData = generateSudoku();
renderGrid(sudokuData.puzzle);

document.getElementById('solve-btn').addEventListener('click', () => {
    renderGrid(sudokuData.solution, true);
});
