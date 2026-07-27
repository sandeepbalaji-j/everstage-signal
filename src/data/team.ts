import type { ManagerProfile, RepProfile } from "./types";

/**
 * Anvaya Observe's team. Rohit carries eight reps against $1.8M a quarter
 * and reports his forecast to the VP every Thursday.
 *
 * `attainment` is projected quarter attainment on the forecast as it currently
 * stands — the number the rep sees in Crystal, not closed-won to date. Priya's
 * 104% is 104% only because Sundaram is still sitting in Commit.
 */

export const DANIEL: ManagerProfile = {
  id: "mgr-deshpande",
  name: "Rohit Deshpande",
  initials: "DO",
  role: "Sales Manager",
  teamQuota: 18_00_00_000,
  repIds: [
    "rep-raghavan",
    "rep-nair",
    "rep-bose",
    "rep-chawla",
    "rep-krishnan",
    "rep-pillai",
    "rep-malhotra",
    "rep-qureshi",
  ],
};

export const PRIYA: RepProfile = {
  id: "rep-raghavan",
  name: "Priya Raghavan",
  initials: "PR",
  role: "Account Executive",
  managerId: DANIEL.id,
  quota: 2_25_00_000,
  openDealCount: 19,
  attainment: 1.04,
    closedWonToDate: 96_00_000,
  tenureYears: 3,
};

export const REPS: RepProfile[] = [
  PRIYA,
  {
    id: "rep-nair",
    name: "Aditya Nair",
    initials: "TF",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_25_00_000,
    openDealCount: 14,
    attainment: 1.31,
    closedWonToDate: 2_94_75_000,
    tenureYears: 5,
  },
  {
    id: "rep-bose",
    name: "Ananya Bose",
    initials: "AB",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_25_00_000,
    openDealCount: 21,
    attainment: 0.91,
    closedWonToDate: 1_17_75_000,
    tenureYears: 2,
  },
  {
    id: "rep-chawla",
    name: "Vikram Chawla",
    initials: "JL",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_00_00_000,
    openDealCount: 11,
    attainment: 0.67,
    closedWonToDate: 1_34_00_000,
    tenureYears: 1,
  },
  {
    id: "rep-krishnan",
    name: "Meera Krishnan",
    initials: "GO",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_25_00_000,
    openDealCount: 17,
    attainment: 1.18,
    closedWonToDate: 2_01_50_000,
    tenureYears: 4,
  },
  {
    id: "rep-pillai",
    name: "Sanjay Pillai",
    initials: "WC",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_25_00_000,
    openDealCount: 16,
    attainment: 0.84,
    closedWonToDate: 1_89_00_000,
    tenureYears: 3,
  },
  {
    id: "rep-malhotra",
    name: "Ritu Malhotra",
    initials: "HB",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_00_00_000,
    openDealCount: 12,
    attainment: 0.78,
    closedWonToDate: 1_56_00_000,
    tenureYears: 1,
  },
  {
    id: "rep-qureshi",
    name: "Farhan Qureshi",
    initials: "DS",
    role: "Account Executive",
    managerId: DANIEL.id,
    quota: 2_25_00_000,
    openDealCount: 18,
    attainment: 0.95,
    closedWonToDate: 2_13_75_000,
    tenureYears: 6,
  },
];

/**
 * The size of the sales organisation Rohit's team sits inside.
 *
 * THE ONE FIGURE ON THE TEAM SCREEN THAT IS NOT COUNTED, and it lives here
 * rather than in JSX so that is visible. It comes from the brief — a 60-person
 * B2B SaaS sales team — not from modelled reps: this prototype models Rohit
 * and his eight, and inventing fifty-two more people to make the number
 * countable would be exactly the placeholder data the project refuses.
 *
 * It is stated as scale, never used in a calculation. Nothing divides by it.
 */
export const SALES_ORG_SIZE = 60;
