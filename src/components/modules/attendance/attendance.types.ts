import type { StaffMember } from "@/types/staff";

export type AttendanceTab = "schedule" | "attendance" | "payroll";

export type ShiftLabel = "Ca sáng" | "Ca chiều" | "Ca tối";

export type Shift = {
  id: string;
  staffId: number;
  date: string;
  start: string;
  end: string;
  label: ShiftLabel;
};

export type ShiftDraft = Omit<Shift, "id">;

export type AttendanceRecord = {
  id: string;
  staffId: number;
  date: string;
  checkIn: string;
  checkOut: string | null;
};

export type PayrollCalculationLine = {
  staffId: number;
  employeeCode: string;
  fullName: string;
  hours: number;
  hourlyRate: number;
  amount: number;
};

export type PayrollPayment = {
  id: string;
  paidAt: string;
  amount: number;
  hours: number;
  employeeCount: number;
  periodFrom: string;
  periodTo: string;
  lines: PayrollCalculationLine[];
};

export type ActiveStaffMember = StaffMember & { status: "active" };
