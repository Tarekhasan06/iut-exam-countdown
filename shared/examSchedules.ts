/** Exam schedules used by the countdown dashboard. Dates are stored as UTC instants corresponding to 9:30 a.m. in Asia/Dhaka. */

export type ExamEntry = {
  id: string;
  kind: "exam" | "no-exam";
  day: string;
  shortDate: string;
  course?: string;
  name?: string;
  room?: string;
  start?: Date;
  end?: Date;
};

const EXAM_TIME = "9:30 a.m. – 12:30 p.m.";
const DHAKA_TIME_ZONE = "Asia/Dhaka";
const DAY = 24 * 60 * 60 * 1000;

const SIXTH_SEMESTER_EXAMS: ExamEntry[] = [
  {
    id: "ipe-4607",
    kind: "exam",
    day: "Friday",
    shortDate: "28 Aug",
    course: "IPE 4607",
    name: "Control Engineering and Industrial Automation",
    room: "3rd AcB 104, 105, 108 · 2nd AcB 201, 202, 304",
    start: new Date("2026-08-28T03:30:00.000Z"),
    end: new Date("2026-08-28T06:30:00.000Z"),
  },
  {
    id: "ipe-4603",
    kind: "exam",
    day: "Monday",
    shortDate: "31 Aug",
    course: "IPE 4603",
    name: "Manufacturing Planning and Control",
    room: "3rd AcB 104, 105, 108 · 2nd AcB 201, 202, 304",
    start: new Date("2026-08-31T03:30:00.000Z"),
    end: new Date("2026-08-31T06:30:00.000Z"),
  },
  {
    id: "ipe-4605",
    kind: "exam",
    day: "Wednesday",
    shortDate: "02 Sep",
    course: "IPE 4605",
    name: "Quality Control and Management",
    room: "3rd AcB 104, 105, 108 · 2nd AcB 201, 202, 304",
    start: new Date("2026-09-02T03:30:00.000Z"),
    end: new Date("2026-09-02T06:30:00.000Z"),
  },
  {
    id: "no-exam-04-sep",
    kind: "no-exam",
    day: "Friday",
    shortDate: "04 Sep",
  },
  {
    id: "ipe-4609",
    kind: "exam",
    day: "Monday",
    shortDate: "07 Sep",
    course: "IPE 4609",
    name: "Product Design I",
    room: "3rd AcB 104, 105, 108 · 2nd AcB 201, 202, 304",
    start: new Date("2026-09-07T03:30:00.000Z"),
    end: new Date("2026-09-07T06:30:00.000Z"),
  },
  {
    id: "ipe-4611",
    kind: "exam",
    day: "Thursday",
    shortDate: "10 Sep",
    course: "IPE 4611",
    name: "Operations Research",
    room: "3rd AcB 104, 105, 108 · 2nd AcB 201, 202, 304",
    start: new Date("2026-09-10T03:30:00.000Z"),
    end: new Date("2026-09-10T06:30:00.000Z"),
  },
];

const SEVENTH_SEMESTER_EXAMS: ExamEntry[] = [
  { id: "ipe-4709", kind: "exam", day: "Tuesday", shortDate: "15 Dec", course: "IPE 4709", name: "Product Design 2", room: "Room to be announced", start: new Date("2026-12-15T03:30:00.000Z"), end: new Date("2026-12-15T06:30:00.000Z") },
  { id: "ipe-4715", kind: "exam", day: "Friday", shortDate: "18 Dec", course: "IPE 4715", name: "Material Handling and Maintenance Management", room: "Room to be announced", start: new Date("2026-12-18T03:30:00.000Z"), end: new Date("2026-12-18T06:30:00.000Z") },
  { id: "ipe-4725", kind: "exam", day: "Monday", shortDate: "21 Dec", course: "IPE 4725", name: "Supply Chain Management", room: "Room to be announced", start: new Date("2026-12-21T03:30:00.000Z"), end: new Date("2026-12-21T06:30:00.000Z") },
  { id: "ipe-4785", kind: "exam", day: "Wednesday", shortDate: "23 Dec", course: "IPE 4785", name: "Reliability and Maintenance Engineering", room: "Room to be announced", start: new Date("2026-12-23T03:30:00.000Z"), end: new Date("2026-12-23T06:30:00.000Z") },
  { id: "ipe-4705", kind: "exam", day: "Friday", shortDate: "25 Dec", course: "IPE 4705", name: "Ergonomics and Safety Management", room: "Room to be announced", start: new Date("2026-12-25T03:30:00.000Z"), end: new Date("2026-12-25T06:30:00.000Z") },
];

export type SemesterSchedule = {
  id: "sixth" | "seventh";
  label: string;
  shortLabel: string;
  exams: ExamEntry[];
};

export const SCHEDULES: SemesterSchedule[] = [
  { id: "sixth", label: "6th Semester · Final Examination", shortLabel: "6th Semester", exams: SIXTH_SEMESTER_EXAMS },
  { id: "seventh", label: "7th Semester · Mid Examination", shortLabel: "7th Semester", exams: SEVENTH_SEMESTER_EXAMS },
];

