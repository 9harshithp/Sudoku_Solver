import { cn } from "@/lib/utils";

interface SudokuCellProps {
  value: number | null;
  row: number;
  col: number;
  isUserEntered: boolean;
  isSolved: boolean;
  isSelected: boolean;
  onChange: (row: number, col: number, value: number | null) => void;
  onClick: (row: number, col: number) => void;
}

export const SudokuCell = ({
  value,
  row,
  col,
  isUserEntered,
  isSolved,
  isSelected,
  onChange,
  onClick,
}: SudokuCellProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "") {
      onChange(row, col, null);
    } else {
      const num = parseInt(val);
      if (num >= 1 && num <= 9) {
        onChange(row, col, num);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow only numbers 1-9, backspace, delete, and arrow keys
    if (
      !/^[1-9]$/.test(e.key) &&
      e.key !== "Backspace" &&
      e.key !== "Delete" &&
      e.key !== "ArrowLeft" &&
      e.key !== "ArrowRight" &&
      e.key !== "ArrowUp" &&
      e.key !== "ArrowDown" &&
      e.key !== "Tab"
    ) {
      e.preventDefault();
    }
  };

  const getBorderClass = () => {
    let classes = "";
    
    // Right border
    if (col === 2 || col === 5) {
      classes += " border-r-[3px] border-r-grid-borderThick";
    } else {
      classes += " border-r border-r-grid-border";
    }
    
    // Bottom border
    if (row === 2 || row === 5) {
      classes += " border-b-[3px] border-b-grid-borderThick";
    } else {
      classes += " border-b border-b-grid-border";
    }
    
    return classes;
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={1}
      value={value || ""}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onClick={() => onClick(row, col)}
      readOnly={isSolved}
      className={cn(
        "w-12 h-12 text-center text-lg font-semibold transition-all duration-200",
        "bg-cell-bg focus:outline-none focus:ring-2 focus:ring-primary focus:z-10",
        "hover:bg-cell-hover",
        getBorderClass(),
        isUserEntered && "text-cell-user font-bold",
        isSolved && "text-cell-solved bg-success/5 cursor-not-allowed",
        isSelected && !isSolved && "ring-2 ring-primary",
        !value && "text-muted-foreground"
      )}
    />
  );
};
