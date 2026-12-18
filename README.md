# No-Rider (GroupPulse)

> **Finish your group assignment without one person having to chase everyone.**

A **student-first, lecturer-optional** group-work coordinator built with Next.js 15 and ready for AWS Amplify Hosting. Designed to solve the free-rider problem in student group projects without forcing lecturers to adopt or monitor another platform 24/7.

---

## Why No-Rider?

- **Student-first by default:** One student creates a group, shares an invite link, picks a leader, assigns tasks, and everyone ticks off their part—zero lecturer setup required.
- **Lecturer-optional:** If a lecturer *wants* to check progress, they can open a shared view with an interactive **Bubble Map**—no account or constant monitoring needed.
- **Early visibility over last-minute panic:** See who owns what, who is stuck, and send friendly nudges days before the deadline.

---

## Key Features

### Student Workspace
- **Filling Project Bubble:** Visual progress bubble that fills with color from `0%` to `100%` as teammates tick off tasks.
- **Task Assignment & Ticking:** Create tasks with an owner and due date, then update status (`Not Started`, `In Progress`, `Stuck (Need Help)`, `Done`).
- **Leader Selection:** Assign or change the group leader with one click.
- **Friendly Nudges & Discussion:** Send 1-tap check-ins to teammates with pending tasks and coordinate in the built-in group chat.
- **Optional Contribution Receipt:** Export or print a clean summary of who ticked off which tasks—useful if proof of contribution is ever needed.

### Optional Lecturer View
- **Interactive Bubble Map:** Central filling project bubble connected to each student's bubble. Hover or click any student to inspect their name, leader badge, last active time, and ticked tasks.
- **Contribution Breakdown:** Quick table showing tasks ticked and completion percentage per student.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Hosting:** AWS Amplify Hosting (`amplify.yml` included)

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Student Workspace & Optional Lecturer View
├── components/
│   ├── BubbleMap.tsx          # Interactive student-to-project bubble map
│   ├── FillingBubble.tsx      # Animated filling project progress bubble
│   └── ReceiptModal.tsx       # Printable Contribution Receipt modal
├── data/
│   └── mockGroup.ts           # Initial sample group data
└── types/
    └── group.ts               # TypeScript interfaces
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploy to AWS Amplify

1. Push this repository to GitHub.
2. Open the **AWS Amplify Console** → **Create new app** → connect `ghostuser-bug/no-rider` (`main` branch).
3. Amplify automatically detects `amplify.yml` and Next.js SSR—click **Save and deploy**.
