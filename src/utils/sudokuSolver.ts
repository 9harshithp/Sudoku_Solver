export type SudokuGrid = (number | null)[][];

export const isValid = (board: SudokuGrid, row: number, col: number, num: number): boolean => {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (board[x][col] === num) return false;
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i + startRow][j + startCol] === num) return false;
    }
  }

  return true;
};

export const solveSudoku = (board: SudokuGrid): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (solveSudoku(board)) {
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

export const solveCell = (board: SudokuGrid, row: number, col: number): number | null => {
  if (board[row][col] !== null) return board[row][col];

  for (let num = 1; num <= 9; num++) {
    if (isValid(board, row, col, num)) {
      const testBoard = board.map(r => [...r]);
      testBoard[row][col] = num;
      
      if (solveSudoku(testBoard)) {
        return num;
      }
    }
  }
  
  return null;
};

export const createEmptyGrid = (): SudokuGrid => {
  return Array(9).fill(null).map(() => Array(9).fill(null));
};

export const deepCopyGrid = (grid: SudokuGrid): SudokuGrid => {
  return grid.map(row => [...row]);
};
