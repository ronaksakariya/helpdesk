import {
  Inbox,
  Lightbulb,
  Users,
  Calculator,
  LayoutGrid,
  Database,
  Clock,
  BarChart2,
  Settings,
} from "lucide-react";

export const views = [
  { name: "My Tickets", count: 3, id: "my-tickets" },
  { name: "Past Due", count: 1, id: "past-due" },
  { name: "High Priority", count: 3, id: "high-priority" },
  { name: "Unassigned", count: 2, id: "unassigned" },
  { name: "All Tickets", count: 6, id: "all-tickets" },
];

export const tickets = [
  {
    id: "OPS-102",
    title: "Cannot access VPN from home network",
    status: "To Do",
    date: "Jun 2",
    created: "06/02/2026 09:14 AM EST",
    priority: "High",
    assignee: "Allie Harmon",
    project: "Network Infrastructure",
    type: "Incident",
    reporter: "Michael Chen",
    messages: [
      {
        sender: "Michael Chen",
        to: "Helpdesk <support@company.com>",
        date: "Jun 2, 2026 9:14 AM",
        body: "Hi team, I keep getting a 'Connection Refused' error when trying to connect to the corporate VPN from my home WiFi. It was working fine yesterday.",
        attachments: ["error_screenshot.png"],
      },
      {
        sender: "Allie Harmon",
        to: "Michael Chen <mchen@company.com>",
        date: "Jun 2, 2026 9:45 AM",
        body: "Hi Michael, we're looking into this. Have you tried restarting the Cisco AnyConnect client, or updating it to version 4.10?",
        attachments: [],
      }
    ],
  },
  {
    id: "APPS-216",
    title: "Request for Adobe Creative Cloud License",
    status: "In Progress",
    date: "Jun 1",
    created: "06/01/2026 14:30 PM EST",
    priority: "Medium",
    assignee: "John Doe",
    project: "Software Licensing",
    type: "Request",
    reporter: "Sarah Jenkins",
    messages: [
      {
        sender: "Sarah Jenkins",
        to: "Helpdesk <support@company.com>",
        date: "Jun 1, 2026 2:30 PM",
        body: "I need an Adobe CC license for a new design project starting next week. Manager approval is attached.",
        attachments: ["approval_email.pdf"],
      }
    ],
  },
  {
    id: "HR-045",
    title: "Payroll portal showing incorrect tax deductions",
    status: "Past Due",
    date: "May 31",
    created: "05/31/2026 11:20 AM EST",
    priority: "High",
    assignee: "Allie Harmon",
    project: "HR Systems",
    type: "Bug",
    reporter: "David Smith",
    messages: [
      {
        sender: "David Smith",
        to: "Helpdesk <support@company.com>",
        date: "May 31, 2026 11:20 AM",
        body: "The ADP portal is calculating my state tax based on California rates, but I moved to Texas last month and updated my address.",
        attachments: [],
      }
    ],
  },
  {
    id: "IT-899",
    title: "New Monitor Replacement for Desk 412",
    status: "Done",
    date: "May 29",
    created: "05/29/2026 10:00 AM EST",
    priority: "Low",
    assignee: "Allie Harmon",
    project: "Hardware",
    type: "Task",
    reporter: "Emily Davis",
    messages: [
      {
        sender: "Emily Davis",
        to: "Helpdesk <support@company.com>",
        date: "May 29, 2026 10:00 AM",
        body: "My second monitor has a dead pixel line down the middle.",
        attachments: [],
      },
      {
        sender: "John Doe",
        to: "Emily Davis <edavis@company.com>",
        date: "May 29, 2026 1:15 PM",
        body: "We have swapped out your monitor with a new Dell 27-inch.",
        attachments: [],
      }
    ],
  },
  {
    id: "SEC-901",
    title: "Suspicious login attempt from unknown IP",
    status: "To Do",
    date: "Jun 2",
    created: "06/02/2026 08:00 AM EST",
    priority: "High",
    assignee: "Unassigned",
    project: "Security Operations",
    type: "Incident",
    reporter: "Automated System Alerts",
    messages: [
      {
        sender: "System Alerts",
        to: "Security Team <secops@company.com>",
        date: "Jun 2, 2026 8:00 AM",
        body: "Alert triggered: 5 failed login attempts for user j.smith from IP 192.168.1.104 within 2 minutes.",
        attachments: [],
      }
    ],
  },
  {
    id: "FAC-112",
    title: "AC is broken in Conference Room B",
    status: "In Progress",
    date: "May 30",
    created: "05/30/2026 15:45 PM EST",
    priority: "Medium",
    assignee: "Unassigned",
    project: "Facilities",
    type: "Request",
    reporter: "Kevin Rogers",
    messages: [
      {
        sender: "Kevin Rogers",
        to: "Facilities <facilities@company.com>",
        date: "May 30, 2026 3:45 PM",
        body: "It is freezing in conference room B. The thermostat seems unresponsive.",
        attachments: [],
      }
    ],
  }
];

export const linkedTickets = [
  { id: "CAP-123", status: "To Do", title: "Review VPN Logs" },
  { id: "CAP-124", status: "In Progress", title: "Update Cisco Client Company-wide" },
];

export const icons = [
  { icon: Inbox, color: "bg-amber-500 text-slate-900", isSpecial: true },
  { icon: Lightbulb, active: true },
  { icon: Users },
  { icon: Calculator },
  { icon: LayoutGrid },
  { icon: Database },
  { icon: Clock },
  { icon: BarChart2 },
  { icon: Settings },
];
