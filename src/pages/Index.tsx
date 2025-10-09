import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SudokuGrid } from "@/components/SudokuGrid";
import { useToast } from "@/hooks/use-toast";
import {
  createEmptyGrid,
  deepCopyGrid,
  solveSudoku,
  solveCell,
  type SudokuGrid as GridType,
} from "@/utils/sudokuSolver";
import { Sparkles, RotateCcw, Eraser, Lightbulb } from "lucide-react";

const Index = () => {
  const [grid, setGrid] = useState<GridType>(createEmptyGrid());
  const [userEnteredCells, setUserEnteredCells] = useState<boolean[][]>(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(false))
  );
  const [solvedCells, setSolvedCells] = useState<boolean[][]>(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(false))
  );
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const { toast } = useToast();

  const handleCellChange = (row: number, col: number, value: number | null) => {
    if (solvedCells[row][col]) return;

    const newGrid = deepCopyGrid(grid);
    const newUserEnteredCells = userEnteredCells.map((r) => [...r]);

    newGrid[row][col] = value;
    newUserEnteredCells[row][col] = value !== null;

    setGrid(newGrid);
    setUserEnteredCells(newUserEnteredCells);
  };

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({ row, col });
  };

  const handleSolve = () => {
    const gridCopy = deepCopyGrid(grid);
    const solved = solveSudoku(gridCopy);

    if (solved) {
      const newSolvedCells = Array(9)
        .fill(null)
        .map(() => Array(9).fill(false));

      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          if (!userEnteredCells[i][j] && gridCopy[i][j] !== null) {
            newSolvedCells[i][j] = true;
          }
        }
      }

      setGrid(gridCopy);
      setSolvedCells(newSolvedCells);
      toast({
        title: "Puzzle Solved! 🎉",
        description: "All cells have been filled successfully.",
      });
    } else {
      toast({
        title: "No Solution Found",
        description: "The puzzle cannot be solved with the given numbers. Please check your entries.",
        variant: "destructive",
      });
    }
  };

  const handleSolveCell = () => {
    if (!selectedCell) {
      toast({
        title: "No Cell Selected",
        description: "Please select a cell to solve.",
        variant: "destructive",
      });
      return;
    }

    const { row, col } = selectedCell;
    
    if (userEnteredCells[row][col] || solvedCells[row][col]) {
      toast({
        title: "Cell Already Filled",
        description: "This cell already contains a number.",
        variant: "destructive",
      });
      return;
    }

    const gridCopy = deepCopyGrid(grid);
    const solution = solveCell(gridCopy, row, col);

    if (solution !== null) {
      const newGrid = deepCopyGrid(grid);
      const newSolvedCells = solvedCells.map((r) => [...r]);

      newGrid[row][col] = solution;
      newSolvedCells[row][col] = true;

      setGrid(newGrid);
      setSolvedCells(newSolvedCells);
      toast({
        title: "Cell Solved! ✨",
        description: `The number ${solution} was placed in the selected cell.`,
      });
    } else {
      toast({
        title: "Cannot Solve Cell",
        description: "Unable to determine a valid number for this cell.",
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setGrid(createEmptyGrid());
    setUserEnteredCells(
      Array(9)
        .fill(null)
        .map(() => Array(9).fill(false))
    );
    setSolvedCells(
      Array(9)
        .fill(null)
        .map(() => Array(9).fill(false))
    );
    setSelectedCell(null);
    toast({
      title: "Board Reset",
      description: "The puzzle has been cleared.",
    });
  };

  const handleClear = () => {
    const newGrid = deepCopyGrid(grid);
    const newSolvedCells = solvedCells.map((r) => [...r]);

    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (solvedCells[i][j]) {
          newGrid[i][j] = null;
          newSolvedCells[i][j] = false;
        }
      }
    }

    setGrid(newGrid);
    setSolvedCells(newSolvedCells);
    toast({
      title: "Solved Cells Cleared",
      description: "All solved numbers have been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Sudoku Solver
          </h1>
          <p className="text-muted-foreground text-lg">
            Enter the known numbers and solve the puzzle instantly
          </p>
        </div>

        {/* Grid Container */}
        <div className="flex justify-center">
          <SudokuGrid
            grid={grid}
            userEnteredCells={userEnteredCells}
            solvedCells={solvedCells}
            selectedCell={selectedCell}
            onCellChange={handleCellChange}
            onCellClick={handleCellClick}
          />
        </div>

        {/* Instructions */}
        <div className="bg-card border border-border rounded-lg p-4 text-sm text-muted-foreground">
          <p className="mb-2">
            <strong className="text-foreground">How to use:</strong>
          </p>
          <ul className="space-y-1 list-disc list-inside">
            <li>Click on a cell and enter numbers 1-9</li>
            <li>Click "Solve" to complete the entire puzzle</li>
            <li>Select a cell and click "Solve Cell" to solve just that cell</li>
            <li>Use "Clear Solved" to remove only AI-solved numbers</li>
            <li>User-entered numbers appear in <span className="text-cell-user font-semibold">blue</span>, solved numbers in <span className="text-cell-solved font-semibold">green</span></li>
          </ul>
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Button
            onClick={handleSolve}
            className="w-full"
            size="lg"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Solve
          </Button>
          <Button
            onClick={handleSolveCell}
            variant="secondary"
            className="w-full"
            size="lg"
          >
            <Lightbulb className="mr-2 h-4 w-4" />
            Solve Cell
          </Button>
          <Button
            onClick={handleClear}
            variant="outline"
            className="w-full"
            size="lg"
          >
            <Eraser className="mr-2 h-4 w-4" />
            Clear Solved
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="w-full"
            size="lg"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
