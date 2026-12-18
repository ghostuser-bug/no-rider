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
  not_started: "Not Started",
  in_progress: "In Progress",
  stuck: "Stuck (Need Help)",
  done: "Done",
};

export default function Home() {
  const [viewMode, setViewMode] = useState<"student" | "lecturer">("student");
  const [leaderId, setLeaderId] = useState<string>("m1");
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [messages, setMessages] =
    useState<DiscussionMessage[]>(INITIAL_MESSAGES);
  const [toast, setToast] = useState<string | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);

  // New task form state
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState(INITIAL_MEMBERS[0].id);
  const [newTaskDue, setNewTaskDue] = useState("2026-12-21");

  // New discussion message state
  const [chatAuthorId, setChatAuthorId] = useState(INITIAL_MEMBERS[0].id);
  const [chatInput, setChatInput] = useState("");

  const members = INITIAL_MEMBERS;
  const projectName = "Cloud Computing Final Project (Group 4)";

  const { doneCount, projectPercent } = useMemo(() => {
    const done = tasks.filter((t) => t.status === "done").length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    return { doneCount: done, projectPercent: pct };
  }, [tasks]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }

  function handleCopyInvite() {
    const link =
      typeof window !== "undefined"
        ? `${window.location.origin}/?invite=group-4-cloud`
        : "https://grouppulse.app/?invite=group-4-cloud";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(link).catch(() => {});
    }
    showToast("Invite link copied! Share it in WhatsApp/Telegram.");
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
    const assignee = members.find((m) => m.id === newTaskAssignee);
    showToast(`Task assigned to ${assignee?.name ?? "teammate"}.`);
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

  function handleNudge(memberName: string) {
    showToast(`Friendly check-in sent to ${memberName}!`);
  }

  const leader = members.find((m) => m.id === leaderId);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot" />
          <div>
            <strong>GroupPulse</strong>
            <span>Student-first · Free-rider solver</span>
          </div>
        </div>

        <div className="mode-switch" role="tablist" aria-label="View mode">
          <button
            type="button"
            className={viewMode === "student" ? "active" : ""}
            onClick={() => setViewMode("student")}
          >
            Student Workspace
          </button>
          <button
            type="button"
            className={viewMode === "lecturer" ? "active" : ""}
            onClick={() => setViewMode("lecturer")}
          >
            Optional Lecturer View
          </button>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleCopyInvite}
          >
            Copy Invite Link
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setReceiptOpen(true)}
          >
            Contribution Receipt
          </button>
        </div>
      </header>

      {toast && <div className="toast">{toast}</div>}

      {viewMode === "student" ? (
        <main className="workspace">
          <section className="hero-card">
            <div className="hero-info">
              <span className="badge">Zero Lecturer Setup Required</span>
              <h1>{projectName}</h1>
              <p className="muted">
                Assign a leader, split tasks clearly, and tick off your part.
                Watch the project bubble fill to 100%—no more chasing teammates
                at the last minute.
              </p>
              <div className="hero-meta">
                <div className="meta-pill">
                  <span>Leader</span>
                  <strong>{leader?.name ?? "Unassigned"} ★</strong>
                </div>
                <div className="meta-pill">
                  <span>Tasks Ticked</span>
                  <strong>
                    {doneCount} / {tasks.length}
                  </strong>
                </div>
                <div className="meta-pill">
                  <span>Final Due</span>
                  <strong>Dec 22, 2026</strong>
                </div>
              </div>
            </div>
            <div className="hero-bubble">
              <FillingBubble
                percent={projectPercent}
                size={160}
                label="Project Filled"
              />
            </div>
          </section>

          <div className="two-col">
            {/* Left column: Tasks */}
            <section className="panel">
              <div className="panel-header">
                <h2>Group Tasks</h2>
                <span className="muted-sm">
                  Tick off tasks to fill the project bubble
                </span>
              </div>

              <form className="add-task-form" onSubmit={handleAddTask}>
                <input
                  type="text"
                  placeholder="Add a task (e.g., Write conclusion section)..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                />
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
                  Assign
                </button>
              </form>

              <div className="task-list">
                {tasks.map((task) => {
                  const owner = members.find((m) => m.id === task.assigneeId);
                  const isDone = task.status === "done";
                  return (
                    <div
                      key={task.id}
                      className={`task-row ${isDone ? "task-done" : ""}`}
                    >
                      <button
                        type="button"
                        className={`tick-box ${isDone ? "checked" : ""}`}
                        onClick={() => handleToggleDone(task.id)}
                        aria-label={`Mark "${task.title}" as ${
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
                          <span>Due {task.dueDate}</span>
                          {task.completedAt && (
                            <span className="done-time">
                              Ticked {task.completedAt}
                            </span>
                          )}
                        </div>
                      </div>

                      <select
                        className={`status-select status-bg-${task.status}`}
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(
                            task.id,
                            e.target.value as TaskStatus
                          )
                        }
                        aria-label="Task status"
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
                  );
                })}
              </div>
            </section>

            {/* Right column: Team + Leader + Discussion */}
            <div className="right-stack">
              <section className="panel">
                <div className="panel-header">
                  <h2>Team &amp; Leader</h2>
                  <span className="muted-sm">Pick 1 leader · Track progress</span>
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
                            </div>
                          </div>
                        </div>

                        <div className="member-actions">
                          {!isLeader && (
                            <button
                              type="button"
                              className="btn-ghost-sm"
                              onClick={() => {
                                setLeaderId(member.id);
                                showToast(
                                  `${member.name} is now Group Leader.`
                                );
                              }}
                            >
                              Make Leader
                            </button>
                          )}
                          {hasPending && (
                            <button
                              type="button"
                              className="btn-nudge"
                              onClick={() => handleNudge(member.name)}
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

              <section className="panel">
                <div className="panel-header">
                  <h2>Group Discussion</h2>
                  <span className="muted-sm">Coordinate &amp; unblock</span>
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
                    placeholder="Discuss tasks or ask for help..."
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
          <section className="lecturer-banner">
            <div>
              <span className="badge">Optional Lecturer View</span>
              <h2>{projectName} — Live Bubble Map</h2>
              <p className="muted-sm">
                Lecturers never have to join or monitor 24/7. If they choose to
                open the shared link, they can hover any student bubble to see
                exactly which tasks are ticked.
              </p>
            </div>
          </section>

          <section className="panel">
            <BubbleMap
              members={members}
              tasks={tasks}
              leaderId={leaderId}
              projectPercent={projectPercent}
            />
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2>Contribution Breakdown</h2>
              <span className="muted-sm">
                Automatic record of student ownership
              </span>
            </div>
            <div className="table-wrap">
              <table className="contrib-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Role</th>
                    <th>Tasks Ticked</th>
                    <th>Completion</th>
                    <th>Last Active</th>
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
                        <td>
                          {m.id === leaderId ? "Group Leader ★" : "Member"}
                        </td>
                        <td>
                          {mDone} / {mTasks.length}
                        </td>
                        <td>{pct}%</td>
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
