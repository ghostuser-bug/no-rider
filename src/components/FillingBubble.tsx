"use client";

interface FillingBubbleProps {
  percent: number;
  size?: number;
  label?: string;
}

export function FillingBubble({
  percent,
  size = 148,
  label = "Completed",
}: FillingBubbleProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const isComplete = clamped === 100;

  return (
    <div
      className={`filling-bubble ${isComplete ? "complete" : ""}`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${label}: ${clamped}%`}
    >
      <div
        className="bubble-liquid"
        style={{
          height: `${clamped}%`,
        }}
      />
      <div className="bubble-content">
        <span className="bubble-percent">{clamped}%</span>
        <span className="bubble-label">
          {isComplete ? "Ready to submit" : label}
        </span>
      </div>
    </div>
  );
}
