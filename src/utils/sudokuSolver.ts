export type SudokuGrid = (number | null)[][];

export type SudokuType = 
  | "standard"
  | "sudoku-x"
  | "irregular"
  | "irregular-x"
  | "hyper"
  | "hyper-x"
  | "extra-region"
  | "odd-even"
  | "offset"
  | "s-doku";

const getBoxSize = (gridSize: number): { rows: number; cols: number } => {
  const sqrt = Math.sqrt(gridSize);
  if (Number.isInteger(sqrt)) {
    return { rows: sqrt, cols: sqrt };
  }
  
  // Common box sizes for non-square grids
  const boxSizes: Record<number, { rows: number; cols: number }> = {
    6: { rows: 2, cols: 3 },
    8: { rows: 2, cols: 4 },
    10: { rows: 2, cols: 5 },
    12: { rows: 3, cols: 4 },
    14: { rows: 2, cols: 7 },
    15: { rows: 3, cols: 5 },
    18: { rows: 3, cols: 6 },
    20: { rows: 4, cols: 5 },
    21: { rows: 3, cols: 7 },
    22: { rows: 2, cols: 11 },
    24: { rows: 4, cols: 6 },
  };
  
  return boxSizes[gridSize] || { rows: 3, cols: 3 };
};

export const isValid = (
  board: SudokuGrid,
  row: number,
  col: number,
  num: number,
  type: SudokuType = "standard",
  gridSize: number = 9
): boolean => {
  // Check row
  for (let x = 0; x < gridSize; x++) {
    if (board[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < gridSize; x++) {
    if (board[x][col] === num) return false;
  }

  // Check box
  const boxSize = getBoxSize(gridSize);
  const startRow = row - (row % boxSize.rows);
  const startCol = col - (col % boxSize.cols);
  for (let i = 0; i < boxSize.rows; i++) {
    for (let j = 0; j < boxSize.cols; j++) {
      if (board[i + startRow][j + startCol] === num) return false;
    }
  }

  // Additional constraints for X variants
  if (type === "sudoku-x" || type === "irregular-x" || type === "hyper-x") {
    // Check main diagonal
    if (row === col) {
      for (let i = 0; i < gridSize; i++) {
        if (board[i][i] === num) return false;
      }
    }
    // Check anti-diagonal
    if (row + col === gridSize - 1) {
      for (let i = 0; i < gridSize; i++) {
        if (board[i][gridSize - 1 - i] === num) return false;
      }
    }
  }

  return true;
};

export const solveSudoku = (
  board: SudokuGrid,
  type: SudokuType = "standard",
  gridSize: number = 9
): boolean => {
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      if (board[row][col] === null) {
        for (let num = 1; num <= gridSize; num++) {
          if (isValid(board, row, col, num, type, gridSize)) {
            board[row][col] = num;

            if (solveSudoku(board, type, gridSize)) {
              return true;
            }

            board[row][col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
};

export const solveCell = (
  board: SudokuGrid,
  row: number,
  col: number,
  type: SudokuType = "standard",
  gridSize: number = 9
): number | null => {
  if (board[row][col] !== null) return board[row][col];

  for (let num = 1; num <= gridSize; num++) {
    if (isValid(board, row, col, num, type, gridSize)) {
      const testBoard = board.map(r => [...r]);
      testBoard[row][col] = num;
      
      if (solveSudoku(testBoard, type, gridSize)) {
        return num;
      }
    }
  }
  
  return null;
};

export const createEmptyGrid = (size: number = 9): SudokuGrid => {
  return Array(size).fill(null).map(() => Array(size).fill(null));
};

export const deepCopyGrid = (grid: SudokuGrid): SudokuGrid => {
  return grid.map(row => [...row]);
};
