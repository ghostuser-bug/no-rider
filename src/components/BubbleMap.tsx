"use client";

import { useState } from "react";
import { Member, Task } from "@/types/group";
import { FillingBubble } from "./FillingBubble";

interface BubbleMapProps {
  members: Member[];
  tasks: Task[];
  leaderId: string;
  projectPercent: number;
}

export function BubbleMap({
  members,
  tasks,
  leaderId,
  projectPercent,
}: BubbleMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(members[0]?.id ?? null);

  const activeMember = members.find((m) => m.id === hoveredId) ?? members[0];
  const activeTasks = activeMember
    ? tasks.filter((t) => t.assigneeId === activeMember.id)
    : [];
  const activeDone = activeTasks.filter((t) => t.status === "done").length;

  // Position member bubbles evenly in a circle around the center (50%, 50%)
  const radiusPercent = 34;

  return (
    <div className="bubble-map-layout">
      <div className="bubble-map-canvas">
        <svg className="bubble-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
          {members.map((member, index) => {
            const angle = (index / members.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * radiusPercent;
            const y = 50 + Math.sin(angle) * radiusPercent;
            const isSelected = member.id === activeMember?.id;
            return (
              <line
                key={member.id}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke={isSelected ? member.color : "#2a3552"}
                strokeWidth={isSelected ? "0.9" : "0.5"}
                strokeDasharray={isSelected ? undefined : "1.5 1.5"}
              />
            );
          })}
        </svg>

        <div className="bubble-map-center">
          <FillingBubble percent={projectPercent} size={136} label="Group Goal" />
        </div>

        {members.map((member, index) => {
          const angle = (index / members.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * radiusPercent;
          const y = 50 + Math.sin(angle) * radiusPercent;

          const memberTasks = tasks.filter((t) => t.assigneeId === member.id);
          const doneCount = memberTasks.filter((t) => t.status === "done").length;
          const pct = memberTasks.length
            ? Math.round((doneCount / memberTasks.length) * 100)
            : 0;
          const isLeader = member.id === leaderId;
          const isSelected = member.id === activeMember?.id;

          return (
            <button
              key={member.id}
              type="button"
              className={`student-node ${isSelected ? "selected" : ""}`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                borderColor: member.color,
                boxShadow: isSelected ? `0 0 24px ${member.color}44` : undefined,
              }}
              onMouseEnter={() => setHoveredId(member.id)}
              onClick={() => setHoveredId(member.id)}
            >
              <span
                className="student-node-avatar"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </span>
              <span className="student-node-name">
                {member.name}
                {isLeader ? " ★" : ""}
              </span>
              <span className="student-node-pct">
                {doneCount}/{memberTasks.length} ({pct}%)
              </span>
            </button>
          );
        })}
      </div>

      {activeMember && (
        <aside className="bubble-inspector">
          <div className="inspector-header">
            <span
              className="avatar-pill"
              style={{ backgroundColor: activeMember.color }}
            >
              {activeMember.initials}
            </span>
            <div>
              <h3>
                {activeMember.name}
                {activeMember.id === leaderId && (
                  <span className="leader-tag">Leader</span>
                )}
              </h3>
              <p className="muted-sm">
                Last active: {activeMember.lastActive} · {activeDone}/
                {activeTasks.length} tasks ticked
              </p>
            </div>
          </div>

          <div className="inspector-tasks">
            <h4>Assigned Tasks</h4>
            {activeTasks.length === 0 ? (
              <p className="muted-sm">No tasks assigned yet.</p>
            ) : (
              <ul>
                {activeTasks.map((t) => (
                  <li key={t.id} className="inspector-task-item">
                    <span className={`status-dot status-${t.status}`} />
                    <div>
                      <div className="task-title-sm">{t.title}</div>
                      <div className="muted-xs">
                        Due {t.dueDate} ·{" "}
                        {t.status === "done"
                          ? `Ticked (${t.completedAt ?? "Done"})`
                          : t.status.replace("_", " ")}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
