export type TaskStatus = "not_started" | "in_progress" | "stuck" | "done";

export interface Member {
  id: string;
  name: string;
  initials: string;
  color: string;
  lastActive: string;
}

export interface Task {
  id: string;
  title: string;
  assigneeId: string;
  dueDate: string;
  status: TaskStatus;
  completedAt?: string;
}

export interface DiscussionMessage {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
}
