"use client";

import { FormEvent, useMemo, useState } from "react";
import { BubbleMap } from "@/components/BubbleMap";
import { FillingBubble } from "@/components/FillingBubble";
import { ReceiptModal } from "@/components/ReceiptModal";
import {
  INITIAL_MEMBERS,
  INITIAL_MESSAGES,
  INITIAL_TASKS,
} from "@/data/mockGroup";
import { DiscussionMessage, Task, TaskStatus } from "@/types/group";

const STATUS_LABELS: Record<TaskStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  stuck: "Stuck",
  done: "Done",
};

function formatReadableDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function getDeadlineInfo(isoDate: string, isDone: boolean) {
  if (isDone) return null;
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return null;
  const due = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) {
    return {
      text: `${Math.abs(diffDays)}d overdue`,
      tone: "overdue" as const,
    };
  }
  if (diffDays === 0) {
    return { text: "Due today", tone: "soon" as const };
  }
  if (diffDays === 1) {
    return { text: "1d left", tone: "soon" as const };
  }
  return { text: `${diffDays}d left`, tone: "normal" as const };
}

export default function Home() {
  const [viewMode, setViewMode] = useState<"student" | "lecturer">("student");
  const [leaderId, setLeaderId] = useState<string>("m1");
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [messages, setMessages] =
    useState<DiscussionMessage[]>(INITIAL_MESSAGES);
  const [nudgedIds, setNudgedIds] = useState<Record<string, string>>({});
  const [inviteCopied, setInviteCopied] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState(INITIAL_MEMBERS[0].id);
  const [newTaskDue, setNewTaskDue] = useState("2026-12-21");

  const [chatAuthorId, setChatAuthorId] = useState(INITIAL_MEMBERS[0].id);
  const [chatInput, setChatInput] = useState("");

  const members = INITIAL_MEMBERS;
  const projectName = "Cloud Computing Final Project (Group 4)";

  const { doneCount, projectPercent } = useMemo(() => {
    const done = tasks.filter((t) => t.status === "done").length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    return { doneCount: done, projectPercent: pct };
  }, [tasks]);

  function handleCopyInvite() {
    const link =
      typeof window !== "undefined"
        ? `${window.location.origin}/?invite=group-4-cloud`
        : "https://no-rider.amplifyapp.com/?invite=group-4-cloud";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(link).catch(() => {});
    }
    setInviteCopied(true);
    setTimeout(() => setInviteCopied(false), 2400);
  }

  function handleToggleDone(taskId: string) {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextStatus: TaskStatus =
          t.status === "done" ? "in_progress" : "done";
        return {
          ...t,
          status: nextStatus,
          completedAt: nextStatus === "done" ? `Today, ${now}` : undefined,
        };
      })
    );
  }

  function handleStatusChange(taskId: string, status: TaskStatus) {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status,
              completedAt: status === "done" ? `Today, ${now}` : undefined,
            }
          : t
      )
    );
  }

  function handleAddTask(e: FormEvent) {
    e.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) return;
    const newTask: Task = {
      id: `t-${Date.now()}`,
      title,
      assigneeId: newTaskAssignee,
      dueDate: newTaskDue,
      status: "not_started",
    };
    setTasks((prev) => [newTask, ...prev]);
    setNewTaskTitle("");
  }

  function handleSendMessage(e: FormEvent) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        authorId: chatAuthorId,
        text,
        timestamp: now,
      },
    ]);
    setChatInput("");
  }

  function handleNudge(memberId: string, memberName: string) {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const pendingTask = tasks.find(
      (t) => t.assigneeId === memberId && t.status !== "done"
    );
    setNudgedIds((prev) => ({ ...prev, [memberId]: now }));
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        authorId: leaderId,
        text: pendingTask
          ? `Check-in for ${memberName}: how is "${pendingTask.title}" going before ${formatReadableDate(pendingTask.dueDate)}?`
          : `Check-in for ${memberName}: please update your task status when you can.`,
        timestamp: now,
      },
    ]);
  }

  const leader = members.find((m) => m.id === leaderId);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <strong>No-Rider</strong>
          <span>Student group coordinator</span>
        </div>

        <nav className="mode-switch desktop-only" aria-label="Workspace view">
          <button
            type="button"
            className={viewMode === "student" ? "active" : ""}
            onClick={() => setViewMode("student")}
          >
            Student workspace
          </button>
          <button
            type="button"
            className={viewMode === "lecturer" ? "active" : ""}
            onClick={() => setViewMode("lecturer")}
          >
            Lecturer view
          </button>
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleCopyInvite}
            title="Copy shareable group invite link"
          >
            {inviteCopied ? "Link copied" : "Copy invite"}
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setReceiptOpen(true)}
            title="Open a printable proof of who completed which tasks"
          >
            Contribution receipt
          </button>
        </div>
      </header>

      {viewMode === "student" ? (
        <main className="workspace">
          <section className="hero-strip">
            <div className="hero-info">
              <p className="eyebrow">Group 4 workspace</p>
              <h1>{projectName}</h1>
              <p className="lead">
                Pick a leader, assign each part to one owner, and tick off tasks
                early so nobody has to chase teammates before submission.
              </p>
              <dl className="hero-stats">
                <div>
                  <dt>Group leader</dt>
                  <dd>{leader?.name ?? "Unassigned"}</dd>
                </div>
                <div>
                  <dt>Tasks ticked</dt>
                  <dd className="mono">
                    {doneCount}/{tasks.length}
                  </dd>
                </div>
                <div>
                  <dt>Submission due</dt>
                  <dd className="mono due-inline">
                    <span>Dec 22, 2026</span>
                    {(() => {
                      const info = getDeadlineInfo(
                        "2026-12-22",
                        projectPercent === 100
                      );
                      return info ? (
                        <span className={`deadline-tag deadline-${info.tone}`}>
                          {info.text}
                        </span>
                      ) : null;
                    })()}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="hero-bubble">
              <FillingBubble
                percent={projectPercent}
                size={136}
                label="Complete"
              />
            </div>
          </section>

          <div className="workspace-grid">
            <section className="section-block">
              <div className="section-head">
                <h2>Tasks</h2>
                <span className="muted-sm">
                  Ticking a task updates the group bubble
                </span>
              </div>

              <form className="add-task-form" onSubmit={handleAddTask}>
                <input
                  type="text"
                  className="task-title-input"
                  placeholder="Task title…"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  aria-label="Task title"
                />
                <div className="add-task-controls">
                  <select
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    aria-label="Assign to"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={newTaskDue}
                    onChange={(e) => setNewTaskDue(e.target.value)}
                    aria-label="Due date"
                  />
                  <button type="submit" className="btn-primary">
                    Assign task
                  </button>
                </div>
              </form>

              <div className="task-list">
                {tasks.length === 0 ? (
                  <p className="empty-state">
                    No tasks yet. Add the first task above to split the work.
                  </p>
                ) : (
                  tasks.map((task) => {
                    const owner = members.find((m) => m.id === task.assigneeId);
                    const isDone = task.status === "done";
                    const deadline = getDeadlineInfo(task.dueDate, isDone);

                    return (
                      <div
                        key={task.id}
                        className={`task-row ${isDone ? "task-done" : ""}`}
                      >
                        <button
                          type="button"
                          className={`tick-box ${isDone ? "checked" : ""}`}
                          onClick={() => handleToggleDone(task.id)}
                          aria-label={`Mark ${task.title} as ${
                            isDone ? "incomplete" : "done"
                          }`}
                        >
                          {isDone ? "✓" : ""}
                        </button>

                        <div className="task-main">
                          <div className="task-title">{task.title}</div>
                          <div className="task-sub">
                            <span
                              className="owner-tag"
                              style={{ borderColor: owner?.color }}
                            >
                              {owner?.name}
                            </span>
                            <span className="mono">
                              Due {formatReadableDate(task.dueDate)}
                            </span>
                            {deadline && (
                              <span
                                className={`deadline-tag deadline-${deadline.tone}`}
                              >
                                {deadline.text}
                              </span>
                            )}
                            {task.completedAt && (
                              <span className="done-time">
                                Ticked {task.completedAt}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="status-pill-wrap">
                          <select
                            className={`status-pill status-bg-${task.status}`}
                            value={task.status}
                            onChange={(e) =>
                              handleStatusChange(
                                task.id,
                                e.target.value as TaskStatus
                              )
                            }
                            aria-label={`Change status for ${task.title}`}
                          >
                            {(Object.keys(STATUS_LABELS) as TaskStatus[]).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {STATUS_LABELS[st]}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <div className="side-column">
              <section className="section-block">
                <div className="section-head">
                  <h2>Team and leader</h2>
                  <span className="muted-sm">One leader, clear ownership</span>
                </div>

                <div className="member-list">
                  {members.map((member) => {
                    const mTasks = tasks.filter(
                      (t) => t.assigneeId === member.id
                    );
                    const mDone = mTasks.filter(
                      (t) => t.status === "done"
                    ).length;
                    const isLeader = member.id === leaderId;
                    const hasPending = mTasks.some((t) => t.status !== "done");
                    const nudgedAt = nudgedIds[member.id];

                    return (
                      <div key={member.id} className="member-row">
                        <div className="member-left">
                          <span
                            className="avatar-pill"
                            style={{ backgroundColor: member.color }}
                          >
                            {member.initials}
                          </span>
                          <div>
                            <strong>
                              {member.name}
                              {isLeader && (
                                <span className="leader-tag">Leader</span>
                              )}
                            </strong>
                            <div className="muted-xs">
                              {mDone}/{mTasks.length} ticked · Active{" "}
                              {member.lastActive}
                              {nudgedAt && ` · Nudged ${nudgedAt}`}
                            </div>
                          </div>
                        </div>

                        <div className="member-actions">
                          {!isLeader && (
                            <button
                              type="button"
                              className="btn-subtle"
                              onClick={() => setLeaderId(member.id)}
                              title={`Make ${member.name} the group leader`}
                              aria-label={`Make ${member.name} the group leader`}
                            >
                              Set leader
                            </button>
                          )}
                          {hasPending && (
                            <button
                              type="button"
                              className="btn-subtle btn-subtle-accent"
                              onClick={() =>
                                handleNudge(member.id, member.name)
                              }
                              title={`Send a check-in to ${member.name} in discussion`}
                              aria-label={`Send a check-in to ${member.name}`}
                            >
                              Nudge
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="section-block">
                <div className="section-head">
                  <h2>Group discussion</h2>
                  <span className="muted-sm">Check-ins and blockers</span>
                </div>

                <div className="chat-feed">
                  {messages.map((msg) => {
                    const author = members.find((m) => m.id === msg.authorId);
                    return (
                      <div key={msg.id} className="chat-msg">
                        <span
                          className="avatar-pill sm"
                          style={{ backgroundColor: author?.color }}
                        >
                          {author?.initials}
                        </span>
                        <div className="chat-body">
                          <div className="chat-meta">
                            <strong>{author?.name}</strong>
                            <span>{msg.timestamp}</span>
                          </div>
                          <p>{msg.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form className="chat-form" onSubmit={handleSendMessage}>
                  <select
                    value={chatAuthorId}
                    onChange={(e) => setChatAuthorId(e.target.value)}
                    aria-label="Posting as"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Post an update or ask for help..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                  />
                  <button type="submit" className="btn-primary">
                    Send
                  </button>
                </form>
              </section>
            </div>
          </div>
        </main>
      ) : (
        <main className="workspace">
          <section className="lecturer-intro">
            <p className="eyebrow">Optional lecturer view</p>
            <h1>{projectName}</h1>
            <p className="lead">
              Lecturers do not need an account or daily monitoring. Open this
              shared view only if you want to inspect which tasks each student
              has ticked.
            </p>
          </section>

          <section className="section-block">
            <BubbleMap
              members={members}
              tasks={tasks}
              leaderId={leaderId}
              projectPercent={projectPercent}
            />
          </section>

          <section className="section-block">
            <div className="section-head">
              <h2>Contribution breakdown</h2>
              <span className="muted-sm">Live record from student ticks</span>
            </div>
            <div className="table-wrap">
              <table className="contrib-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Role</th>
                    <th>Tasks ticked</th>
                    <th>Completion</th>
                    <th>Last active</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => {
                    const mTasks = tasks.filter((t) => t.assigneeId === m.id);
                    const mDone = mTasks.filter(
                      (t) => t.status === "done"
                    ).length;
                    const pct = mTasks.length
                      ? Math.round((mDone / mTasks.length) * 100)
                      : 0;
                    return (
                      <tr key={m.id}>
                        <td>
                          <strong>{m.name}</strong>
                        </td>
                        <td>{m.id === leaderId ? "Group leader" : "Member"}</td>
                        <td className="mono">
                          {mDone}/{mTasks.length}
                        </td>
                        <td className="mono">{pct}%</td>
                        <td>{m.lastActive}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      <nav className="mobile-bottom-nav" aria-label="Mobile workspace switch">
        <button
          type="button"
          className={viewMode === "student" ? "active" : ""}
          onClick={() => setViewMode("student")}
        >
          Student workspace
        </button>
        <button
          type="button"
          className={viewMode === "lecturer" ? "active" : ""}
          onClick={() => setViewMode("lecturer")}
        >
          Lecturer view
        </button>
      </nav>

      <ReceiptModal
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        projectName={projectName}
        members={members}
        tasks={tasks}
        leaderId={leaderId}
        projectPercent={projectPercent}
      />
    </div>
  );
}
