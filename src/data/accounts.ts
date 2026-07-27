import type { Account, Contact } from "./types";

/**
 * Accounts Priya is working this quarter. Only the ones a screen actually names
 * carry contacts — the rest exist so the pipeline list is real.
 */

export const ACCOUNTS: Account[] = [
  {
    id: "acc-meridian",
    name: "Sundaram Logistics",
    industry: "Freight and logistics",
    employeeCount: 2400,
  },
  {
    id: "acc-halberd",
    name: "Arka Systems",
    industry: "Industrial software",
    employeeCount: 890,
  },
  {
    id: "acc-vantage",
    name: "Annapurna Foods",
    industry: "Food manufacturing",
    employeeCount: 5100,
  },
  {
    id: "acc-coastal",
    name: "Sagar Freight",
    industry: "Freight and logistics",
    employeeCount: 1300,
  },
  { id: "acc-sable", name: "Suryodaya Energy", industry: "Utilities", employeeCount: 3200 },
  {
    id: "acc-kirkwall",
    name: "Konkan Shipping",
    industry: "Maritime",
    employeeCount: 740,
  },
  {
    id: "acc-arden",
    name: "Ayush Biosciences",
    industry: "Life sciences",
    employeeCount: 1800,
  },
  {
    id: "acc-kestrel",
    name: "Kaveri Financial",
    industry: "Financial services",
    employeeCount: 6400,
  },
  {
    id: "acc-ironvale",
    name: "Lohit Manufacturing",
    industry: "Manufacturing",
    employeeCount: 4200,
  },
  {
    id: "acc-northgate",
    name: "Narmada Utilities",
    industry: "Utilities",
    employeeCount: 2900,
  },
  {
    id: "acc-ashcombe",
    name: "Vasant Chemicals",
    industry: "Chemicals",
    employeeCount: 1600,
  },
  {
    id: "acc-cobalt",
    name: "Sanjeevani Health",
    industry: "Healthcare",
    employeeCount: 3800,
  },
  {
    id: "acc-harrowgate",
    name: "Setu Insurance",
    industry: "Insurance",
    employeeCount: 5600,
  },
  {
    id: "acc-brightpath",
    name: "Prabhat Retail",
    industry: "Retail",
    employeeCount: 980,
  },
  {
    id: "acc-fernbrook",
    name: "Tarang Media",
    industry: "Media",
    employeeCount: 420,
  },
  {
    id: "acc-pellham",
    name: "Malabar Foods",
    industry: "Food manufacturing",
    employeeCount: 1100,
  },
  {
    id: "acc-lumen",
    name: "Prakash Analytics",
    industry: "Software",
    employeeCount: 260,
  },
  {
    id: "acc-tessellate",
    name: "Ojas Software",
    industry: "Software",
    employeeCount: 140,
  },
  {
    id: "acc-duncastle",
    name: "Dhruva Legal",
    industry: "Legal services",
    employeeCount: 610,
  },
];

/**
 * Sundaram's buying committee, plus the two people named in signals on other
 * deals.
 *
 * Shalini is the shape of the whole problem: she signs, and across nine weeks
 * she has been in the room once, for eighteen minutes. `callsAttended` here is
 * the full historical record. A signal's evidence carries its own snapshot of
 * these counts as they stood at detection time.
 */
export const CONTACTS: Contact[] = [
  {
    id: "con-ravi",
    accountId: "acc-meridian",
    name: "Ravi Menon",
    initials: "RM",
    title: "Director of Data Engineering",
    role: "champion",
    callsInvited: 6,
    callsAttended: 6,
    lastAttendedAt: "2026-02-24T10:00:00+00:00",
  },
  {
    id: "con-sandra",
    accountId: "acc-meridian",
    name: "Shalini Verma",
    initials: "SW",
    title: "VP Engineering",
    role: "economic_buyer",
    callsInvited: 3,
    callsAttended: 1,
    lastAttendedAt: "2026-02-24T10:00:00+00:00",
  },
  {
    id: "con-karthik",
    accountId: "acc-meridian",
    name: "Karthik Iyer",
    initials: "KI",
    title: "Senior Data Engineer",
    role: "technical_evaluator",
    callsInvited: 3,
    callsAttended: 3,
    lastAttendedAt: "2026-02-20T13:00:00+00:00",
  },
  {
    id: "con-tom",
    accountId: "acc-meridian",
    name: "Rakesh Bhatt",
    initials: "TA",
    title: "Procurement Manager",
    role: "procurement",
    callsInvited: 1,
    callsAttended: 0,
    lastAttendedAt: null,
  },
  {
    id: "con-ortiz",
    accountId: "acc-halberd",
    name: "Imran Shaikh",
    initials: "BO",
    title: "Platform Engineer",
    role: "technical_evaluator",
    callsInvited: 4,
    callsAttended: 4,
    lastAttendedAt: "2026-02-18T15:00:00+00:00",
  },
  {
    id: "con-dunne",
    accountId: "acc-halberd",
    name: "Divya Raman",
    initials: "MD",
    title: "VP Operations",
    role: "economic_buyer",
    callsInvited: 4,
    callsAttended: 3,
    lastAttendedAt: "2026-02-18T15:00:00+00:00",
  },
  {
    id: "con-abara",
    accountId: "acc-vantage",
    name: "Kavya Reddy",
    initials: "NA",
    title: "Head of Data Platform",
    role: "champion",
    callsInvited: 3,
    callsAttended: 3,
    lastAttendedAt: "2026-02-13T11:00:00+00:00",
  },
  {
    id: "con-nowak",
    accountId: "acc-kestrel",
    name: "Rahul Bakshi",
    initials: "AN",
    title: "Head of Data Engineering",
    role: "champion",
    callsInvited: 7,
    callsAttended: 7,
    lastAttendedAt: "2026-02-19T14:00:00+00:00",
  },
  {
    id: "con-vos",
    accountId: "acc-kestrel",
    name: "Ishita Sen",
    initials: "HV",
    title: "VP Technology",
    role: "economic_buyer",
    callsInvited: 4,
    callsAttended: 2,
    lastAttendedAt: "2026-01-29T10:00:00+00:00",
  },
  {
    id: "con-lindgren",
    accountId: "acc-sable",
    name: "Arjun Kamath",
    initials: "EL",
    title: "Director of Engineering",
    role: "champion",
    callsInvited: 5,
    callsAttended: 5,
    lastAttendedAt: "2026-02-19T14:00:00+00:00",
  },
];
