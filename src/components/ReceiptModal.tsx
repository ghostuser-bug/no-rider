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
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">Contribution receipt</p>
            <h2 id="receipt-title">{projectName}</h2>
            <p className="muted-sm">
              {projectPercent}% complete. Export this record if your lecturer
              asks who completed which tasks.
            </p>
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={onClose}
            aria-label="Close receipt"
          >
            Close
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
                  {memberTasks.length === 0 ? (
                    <span className="muted-xs">No tasks assigned</span>
                  ) : (
                    memberTasks.map((t) => (
                      <span
                        key={t.id}
                        className={`chip ${t.status === "done" ? "chip-done" : ""}`}
                      >
                        {t.status === "done" ? "Done: " : "Pending: "}
                        {t.title}
                      </span>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Done
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.print()}
          >
            Print or save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
