import type { AttendanceRecord, Shift } from "./attendance.types";

export const SHIFT_TEMPLATES = [
  { label: "Ca sáng", start: "09:00", end: "13:00" },
  { label: "Ca chiều", start: "13:00", end: "17:00" },
  { label: "Ca tối", start: "17:00", end: "21:00" },
] as const;

export function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export function hoursWorked(record: AttendanceRecord) {
  if (!record.checkOut) return 0;
  return Math.max(
    0,
    (parseTime(record.checkOut) - parseTime(record.checkIn)) / 60,
  );
}

export function formatHours(hours: number) {
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }).format(
    hours,
  );
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("vi-VN", options).format(date);
}

export function getWeekDays(offset: number) {
  const today = new Date();
  const mondayOffset = (today.getDay() + 6) % 7;
  const monday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  monday.setDate(monday.getDate() - mondayOffset + offset * 7);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

export function getWeekOffsetForDate(value: string) {
  const selectedDate = new Date(`${value}T00:00:00`);
  if (Number.isNaN(selectedDate.getTime())) return 0;
  const monday = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate(),
  );
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const currentMonday = getWeekDays(0)[0];
  const selectedUtc = Date.UTC(
    monday.getFullYear(),
    monday.getMonth(),
    monday.getDate(),
  );
  const currentUtc = Date.UTC(
    currentMonday.getFullYear(),
    currentMonday.getMonth(),
    currentMonday.getDate(),
  );
  return Math.round((selectedUtc - currentUtc) / (7 * 24 * 60 * 60 * 1000));
}

export function makeInitialShifts(
  days: Date[],
  activeStaff: Array<{ id: number; status: "active" }>,
): Shift[] {
  return days.flatMap((day, dayIndex) => {
    if (day.getDay() === 0) return [];
    return [0, 1, 2].map((slot) => {
      const staff = activeStaff[(dayIndex + slot) % activeStaff.length];
      const template = SHIFT_TEMPLATES[slot] ?? SHIFT_TEMPLATES[0];
      return {
        id: `${staff.id}-${dateKey(day)}`,
        staffId: staff.id,
        date: dateKey(day),
        start: template.start,
        end: template.end,
        label: template.label,
      };
    });
  });
}

export function makeInitialAttendance(
  shifts: Shift[],
  today: string,
): AttendanceRecord[] {
  return shifts
    .filter((shift) => shift.date < today)
    .map((shift, index) => {
      const checkInMinutes = parseTime(shift.start) + (index % 4) * 3;
      const checkOutMinutes = parseTime(shift.end) - (index % 3) * 5;
      const toTime = (minutes: number) =>
        `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
      return {
        id: `${shift.staffId}-${shift.date}`,
        staffId: shift.staffId,
        date: shift.date,
        checkIn: toTime(checkInMinutes),
        checkOut: toTime(checkOutMinutes),
      };
    });
}
