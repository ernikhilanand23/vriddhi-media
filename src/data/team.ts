import type { TeamMember } from "@/types";

/**
 * Existing team roles published in project brief from Vriddhi Media.
 * No qualifications, achievements, experience durations, or synthetic portraits are invented.
 * Leadership names/bios are intentionally omitted until verified and approved.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Sumanta Kumar", role: "Web Developer", discipline: "Web Development", initials: "SK" },
  { name: "Divyanshu Kumar", role: "Content Writer", discipline: "Content", initials: "DK" },
  { name: "Harsh Raj", role: "Content Writer", discipline: "Content", initials: "HR" },
  { name: "Palak Shail", role: "Social Media Manager", discipline: "Social Media", initials: "PS" },
  {
    name: "Shristy Srivastava",
    role: "Social Media Manager",
    discipline: "Social Media",
    initials: "SS",
  },
  { name: "Nikhil Anand", role: "Graphic Designer", discipline: "Creative Design", initials: "NA" },
  { name: "Ritika", role: "Graphic Designer", discipline: "Creative Design", initials: "R" },
  {
    name: "Patrick Durham",
    role: "Meta Ads Manager",
    discipline: "Performance Marketing",
    initials: "PD",
  },
  { name: "Amit", role: "Meta Ads Manager", discipline: "Performance Marketing", initials: "A" },
  { name: "Raunak Jha", role: "Video Editor", discipline: "Video Editing", initials: "RJ" },
  { name: "Subham Agrawal", role: "Video Editor", discipline: "Video Editing", initials: "SA" },
  { name: "Anisha Anand", role: "Video Editor", discipline: "Video Editing", initials: "AA" },
];

export const TEAM_DISCIPLINES: TeamMember["discipline"][] = [
  "Web Development",
  "Performance Marketing",
  "Social Media",
  "Creative Design",
  "Content",
  "Video Editing",
];
