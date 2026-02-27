interface ScoreBarProps {
    label   : string;
    value   : number;
    color   : string;
  }
  
  export function ScoreBar({ label, value, color }: ScoreBarProps) {
    const pct = Math.min(Math.max(value, 0), 1) * 100;
    return (
      <div className="flex items-center gap-3">
        <span className="w-20 text-slate-400 text-xs uppercase
                         font-medium tracking-wide shrink-0">
          {label}
        </span>
        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
        <span className="w-14 text-right text-slate-500
                         font-mono text-xs shrink-0">
          {value.toFixed(4)}
        </span>
      </div>
    );
  }
  