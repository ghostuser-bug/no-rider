import { DiscussionMessage, Member, Task } from "@/types/group";

export const INITIAL_MEMBERS: Member[] = [
  {
    id: "m1",
    name: "Akram",
    initials: "AK",
    color: "#ff9900",
    lastActive: "Just now",
  },
  {
    id: "m2",
    name: "Sarah",
    initials: "SR",
    color: "#38bdf8",
    lastActive: "12m ago",
  },
  {
    id: "m3",
    name: "Daniel",
    initials: "DN",
    color: "#a78bfa",
    lastActive: "2d ago",
  },
  {
    id: "m4",
    name: "Mei Ling",
    initials: "ML",
    color: "#34d399",
    lastActive: "1h ago",
  },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: "t1",
    title: "Architecture diagram & AWS Amplify setup",
    assigneeId: "m1",
    dueDate: "2026-12-20",
    status: "done",
    completedAt: "Dec 18, 10:15 AM",
  },
  {
    id: "t2",
    title: "User survey & problem statement slides",
    assigneeId: "m2",
    dueDate: "2026-12-20",
    status: "done",
    completedAt: "Dec 18, 11:40 AM",
  },
  {
    id: "t3",
    title: "Database schema & API endpoints",
    assigneeId: "m4",
    dueDate: "2026-12-21",
    status: "in_progress",
  },
  {
    id: "t4",
    title: "Cost analysis & deployment section",
    assigneeId: "m3",
    dueDate: "2026-12-19",
    status: "not_started",
  },
  {
    id: "t5",
    title: "Final demo video & rehearsal",
    assigneeId: "m1",
    dueDate: "2026-12-22",
    status: "not_started",
  },
];

export const INITIAL_MESSAGES: DiscussionMessage[] = [
  {
    id: "msg1",
    authorId: "m1",
    text: "I've set up the repo and Amplify config. Let's pick our leader and lock in tasks.",
    timestamp: "10:20 AM",
  },
  {
    id: "msg2",
    authorId: "m2",
    text: "Just ticked off the problem statement slides! @Daniel let us know if you need help with cost analysis.",
    timestamp: "11:42 AM",
  },
];
