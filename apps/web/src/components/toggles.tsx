import type { ReactNode } from "react";

export const ACC = "#54f0a8";
const ACC_SOFT = "rgba(84,240,168,0.14)";

const CHIP =
  "cursor-pointer px-[12px] py-[6px] font-mono text-[12px] font-semibold transition-colors";

function chipStyle(on: boolean) {
  return {
    color: on ? ACC : "#9587bd",
    background: on ? ACC_SOFT : "transparent",
  } as const;
}

export function FieldLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`${className}font-pixel text-[8px] tracking-[0.06em] text-dim`}>
      {children}
    </span>
  );
}

export function Switch({
  checked,
  onChange,
  onLabel = "ON",
  offLabel = "OFF",
  ariaLabel,
}: {
  checked: boolean;
  onChange: () => void;
  onLabel?: string;
  offLabel?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onChange}
      className={`${CHIP} border-2 border-edge`}
      style={chipStyle(checked)}
    >
      {checked ? onLabel : offLabel}
    </button>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div className="flex border-2 border-edge bg-bg" role="tablist" aria-label={ariaLabel}>
      {options.map((opt) => {
        const on = opt === value;
        return (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(opt)}
            className={`${CHIP} border-r-2 border-edge last:border-r-0`}
            style={chipStyle(on)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
