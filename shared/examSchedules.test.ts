import { describe, expect, it } from "vitest";
import { SCHEDULES } from "./examSchedules";

describe("exam schedules", () => {
  it("keeps the 7th Semester mid-examination routine separate from the 6th Semester routine", () => {
    const sixth = SCHEDULES.find((schedule) => schedule.id === "sixth");
    const seventh = SCHEDULES.find((schedule) => schedule.id === "seventh");

    expect(sixth?.exams.map((exam) => exam.course)).toEqual(["IPE 4607", "IPE 4603", "IPE 4605", undefined, "IPE 4609", "IPE 4611"]);
    expect(seventh?.label).toBe("7th Semester · Mid Examination");
    expect(seventh?.exams.map((exam) => exam.course)).toEqual(["IPE 4709", "IPE 4715", "IPE 4725", "IPE 4785", "IPE 4705"]);
  });

  it("uses the requested 7th Semester dates and course names", () => {
    const seventh = SCHEDULES.find((schedule) => schedule.id === "seventh");
    const exams = seventh?.exams ?? [];

    expect(exams.map((exam) => exam.shortDate)).toEqual(["15 Dec", "18 Dec", "21 Dec", "23 Dec", "25 Dec"]);
    expect(exams.map((exam) => exam.name)).toEqual([
      "Product Design 2",
      "Material Handling and Maintenance Management",
      "Supply Chain Management",
      "Reliability and Maintenance Engineering",
      "Ergonomics and Safety Management",
    ]);
    expect(exams.every((exam) => exam.kind === "exam")).toBe(true);
  });
});
