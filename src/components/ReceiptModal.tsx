"use client";

import { Member, Task } from "@/types/group";

interface ReceiptModalProps {
  open: boolean;
  onClose: () => void;
  projectName: string;
  members: Member[];
  tasks: Task[];
  leaderId: string;
  projectPercent: number;
}

export function ReceiptModal({
  open,
  onClose,
  projectName,
  members,
  tasks,
  leaderId,
  projectPercent,
}: ReceiptModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="badge">Optional Contribution Receipt</span>
            <h2>{projectName}</h2>
            <p className="muted-sm">
              Shareable proof of task ownership &amp; completion ({projectPercent}%
              complete) — only needed if your lecturer asks.
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="receipt-list">
          {members.map((member) => {
            const memberTasks = tasks.filter((t) => t.assigneeId === member.id);
            const doneTasks = memberTasks.filter((t) => t.status === "done");
            const isLeader = member.id === leaderId;

            return (
              <div key={member.id} className="receipt-row">
                <div className="receipt-member">
                  <span
                    className="avatar-pill"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </span>
                  <div>
                    <strong>
                      {member.name}
                      {isLeader && <span className="leader-tag">Leader</span>}
                    </strong>
                    <div className="muted-xs">
                      {doneTasks.length} of {memberTasks.length} tasks ticked
                    </div>
                  </div>
                </div>
                <div className="receipt-tasks">
                  {memberTasks.map((t) => (
                    <span
                      key={t.id}
                      className={`chip ${t.status === "done" ? "chip-done" : ""}`}
                    >
                      {t.status === "done" ? "✓ " : "○ "}
                      {t.title}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              window.print();
            }}
          >
            Print / Save as PDF
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
