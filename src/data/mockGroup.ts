import { DiscussionMessage, Member, Task } from "@/types/group";

export const INITIAL_MEMBERS: Member[] = [
  {
    id: "m1",
    name: "Akram",
    initials: "AK",
    color: "#D94E28",
    lastActive: "Just now",
  },
  {
    id: "m2",
    name: "Sarah",
    initials: "SR",
    color: "#2563EB",
    lastActive: "12m ago",
  },
  {
    id: "m3",
    name: "Daniel",
    initials: "DN",
    color: "#6D28D9",
    lastActive: "2d ago",
  },
  {
    id: "m4",
    name: "Mei Ling",
    initials: "ML",
    color: "#1E7E52",
    lastActive: "1h ago",
  },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: "t1",
    title: "Architecture diagram and AWS Amplify setup",
    assigneeId: "m1",
    dueDate: "2026-12-20",
    status: "done",
    completedAt: "Dec 18, 10:15 AM",
  },
  {
    id: "t2",
    title: "User survey and problem statement slides",
    assigneeId: "m2",
    dueDate: "2026-12-20",
    status: "done",
    completedAt: "Dec 18, 11:40 AM",
  },
  {
    id: "t3",
    title: "Database schema and API endpoints",
    assigneeId: "m4",
    dueDate: "2026-12-21",
    status: "in_progress",
  },
  {
    id: "t4",
    title: "Cost analysis and deployment section",
    assigneeId: "m3",
    dueDate: "2026-12-19",
    status: "not_started",
  },
  {
    id: "t5",
    title: "Final demo video and rehearsal",
    assigneeId: "m1",
    dueDate: "2026-12-22",
    status: "not_started",
  },
];

export const INITIAL_MESSAGES: DiscussionMessage[] = [
  {
    id: "msg1",
    authorId: "m1",
    text: "Repo and Amplify config are up. Let us pick our leader and lock in tasks.",
    timestamp: "10:20 AM",
  },
  {
    id: "msg2",
    authorId: "m2",
    text: "Ticked off the problem statement slides. Daniel, let us know if you need help with cost analysis.",
    timestamp: "11:42 AM",
  },
];
