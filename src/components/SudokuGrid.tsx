import { SudokuCell } from "./SudokuCell";
import type { SudokuGrid as GridType, SudokuType } from "@/utils/sudokuSolver";

interface SudokuGridProps {
  grid: GridType;
  userEnteredCells: boolean[][];
  solvedCells: boolean[][];
  selectedCell: { row: number; col: number } | null;
  onCellChange: (row: number, col: number, value: number | null) => void;
  onCellClick: (row: number, col: number) => void;
  gridSize: number;
  sudokuType: SudokuType;
}

export const SudokuGrid = ({
  grid,
  userEnteredCells,
  solvedCells,
  selectedCell,
  onCellChange,
  onCellClick,
}: SudokuGridProps) => {
  return (
    <div className="inline-block border-[3px] border-grid-borderThick rounded-lg overflow-hidden shadow-xl bg-card">
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex">
          {row.map((_, colIndex) => (
            <SudokuCell
              key={`${rowIndex}-${colIndex}`}
              value={grid[rowIndex][colIndex]}
              row={rowIndex}
              col={colIndex}
              isUserEntered={userEnteredCells[rowIndex][colIndex]}
              isSolved={solvedCells[rowIndex][colIndex]}
              isSelected={
                selectedCell?.row === rowIndex && selectedCell?.col === colIndex
              }
              onChange={onCellChange}
              onClick={onCellClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
