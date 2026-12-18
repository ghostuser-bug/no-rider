"use client";

interface FillingBubbleProps {
  percent: number;
  size?: number;
  label?: string;
}

export function FillingBubble({
  percent,
  size = 148,
  label = "Project",
}: FillingBubbleProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const isComplete = clamped === 100;

  return (
    <div
      className={`filling-bubble ${isComplete ? "complete" : ""}`}
      style={{ width: size, height: size }}
      aria-label={`${label} completion ${clamped}%`}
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
          {isComplete ? "100% Complete!" : label}
        </span>
      </div>
    </div>
  );
}
