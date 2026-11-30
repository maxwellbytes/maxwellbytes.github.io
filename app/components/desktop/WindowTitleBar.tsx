'use client';

interface WindowTitleBarProps {
  title: string;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize?: () => void;
}

// removed the cursor-move from the parent div so no need for span and such. Going to keep it anyway in case I want to revert back to that
export function WindowTitleBar({ title, onClose, onMinimize, onMaximize }: WindowTitleBarProps) {
  return (
    <div className="title-bar font-jetbrains flex items-center justify-between text-text px-2 py-1 bg-crust">
      <span className="font-bold text-m">{title}</span>
      <span className="self-stretch flex items-center cursor-default">
      <div className="controls flex flex-row gap-1" onMouseDown={(e) => e.stopPropagation()}
  onClick={(e) => e.stopPropagation()}>
        <button onClick={onMaximize} aria-label="Maximize" className="bg-maxim w-3 h-3 leading-none rounded-full hover:bg-maxim/75"></button>
          <button onClick={onMinimize} aria-label="Minimize" className="bg-minim w-3 h-3 rounded-full leading-none hover:bg-minim/75"></button>
        <button onClick={onClose} aria-label="Close" className="bg-close w-3 h-3 rounded-full hover:bg-close/75"></button>
      </div>
      </span>
    </div>
  );
}