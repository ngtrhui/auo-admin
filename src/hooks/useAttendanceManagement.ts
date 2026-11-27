"use client";

import { useMemo, useState } from "react";
import { INITIAL_STAFF } from "@/data/staff";
import type { StaffMember } from "@/types/staff";
import type {
  AttendanceRecord,
  AttendanceTab,
  PayrollPayment,
  Shift,
  ShiftDraft,
} from "@/components/modules/attendance/attendance.types";
import {
  dateKey,
  getWeekDays,
  getWeekOffsetForDate,
  hoursWorked,
  makeInitialAttendance,
  makeInitialShifts,
} from "@/components/modules/attendance/attendance.utils";

const hourlyRates: Record<number, number> = {
  124: 65000,
  123: 80000,
  122: 60000,
  120: 70000,
};

export function useAttendanceManagement() {
  const [activeTab, setActiveTab] = useState<AttendanceTab>("schedule");
  const [weekOffset, setWeekOffset] = useState(0);
  const [search, setSearch] = useState("");
  const activeStaff = useMemo(
    () =>
      INITIAL_STAFF.filter(
        (staff): staff is StaffMember & { status: "active" } =>
          staff.status === "active",
      ),
    [],
  );
  const [shifts, setShifts] = useState<Shift[]>(() =>
    makeInitialShifts(getWeekDays(0), activeStaff),
  );
  const [records, setRecords] = useState<AttendanceRecord[]>(() =>
    makeInitialAttendance(
      makeInitialShifts(getWeekDays(0), activeStaff),
      dateKey(new Date()),
    ),
  );
  const [rates, setRates] = useState<Record<number, number>>(hourlyRates);
  const [shiftDraft, setShiftDraft] = useState<ShiftDraft | null>(null);
  const [editingShiftId, setEditingShiftId] = useState<string | null>(null);
  const [paidRecordIds, setPaidRecordIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [paymentHistory, setPaymentHistory] = useState<PayrollPayment[]>([]);
  const [isConfirmPaymentOpen, setIsConfirmPaymentOpen] = useState(false);

  const weekDays = useMemo(() => getWeekDays(weekOffset), [weekOffset]);
  const today = dateKey(new Date());
  const weekStart = dateKey(weekDays[0]);
  const weekEnd = dateKey(weekDays[6]);
  const weekShifts = shifts.filter(
    (shift) => shift.date >= weekStart && shift.date <= weekEnd,
  );
  const unpaidRecords = records.filter(
    (record) => record.checkOut && !paidRecordIds.has(record.id),
  );
  const unpaidHours = unpaidRecords.reduce(
    (sum, record) => sum + hoursWorked(record),
    0,
  );
  const unpaidPayroll = unpaidRecords.reduce(
    (sum, record) => sum + hoursWorked(record) * (rates[record.staffId] ?? 0),
    0,
  );
  const todaysShifts = shifts.filter((shift) => shift.date === today);
  const todaysRecords = records.filter((record) => record.date === today);
  const normalizedSearch = search.trim().toLocaleLowerCase("vi");
  const filteredStaff = activeStaff.filter((member) => {
    if (!normalizedSearch) return true;
    return `${member.fullName} ${member.employeeCode}`
      .toLocaleLowerCase("vi")
      .includes(normalizedSearch);
  });

  const openShiftEditor = (
    date: string,
    staffId?: number,
    label: Shift["label"] = "Ca sáng",
  ) => {
    const targetStaffId =
      staffId ??
      activeStaff.find(
        (member) =>
          !shifts.some(
            (shift) => shift.date === date && shift.staffId === member.id,
          ),
      )?.id ??
      activeStaff[0].id;
    const existing = shifts.find(
      (shift) => shift.date === date && shift.staffId === targetStaffId,
    );
    setEditingShiftId(existing?.id ?? null);
    setShiftDraft(
      existing
        ? {
            staffId: existing.staffId,
            date: existing.date,
            start: existing.start,
            end: existing.end,
            label: existing.label,
          }
        : {
            staffId: targetStaffId,
            date,
            start:
              label === "Ca chiều"
                ? "13:00"
                : label === "Ca tối"
                  ? "17:00"
                  : "09:00",
            end:
              label === "Ca chiều"
                ? "17:00"
                : label === "Ca tối"
                  ? "21:00"
                  : "13:00",
            label,
          },
    );
  };

  const saveShift = () => {
    if (!shiftDraft || shiftDraft.start >= shiftDraft.end) return;
    const key = `${shiftDraft.staffId}-${shiftDraft.date}`;
    setShifts((current) => [
      ...current.filter((shift) => {
        if (shift.id === editingShiftId) return false;
        return !(
          shift.date === shiftDraft.date && shift.staffId === shiftDraft.staffId
        );
      }),
      { ...shiftDraft, id: key },
    ]);
    setEditingShiftId(null);
    setShiftDraft(null);
  };

  const deleteShift = () => {
    if (!shiftDraft) return;
    setShifts((current) =>
      current.filter((shift) =>
        editingShiftId
          ? shift.id !== editingShiftId
          : !(
              shift.date === shiftDraft.date &&
              shift.staffId === shiftDraft.staffId
            ),
      ),
    );
    setEditingShiftId(null);
    setShiftDraft(null);
  };

  const saveAttendance = (
    staffId: number,
    checkIn: string,
    checkOut: string | null,
  ) => {
    if (!checkIn || (checkOut && checkOut <= checkIn)) return;
    const id = `${staffId}-${today}`;
    const updatedRecord = { id, staffId, date: today, checkIn, checkOut };
    setRecords((current) =>
      current.some((record) => record.id === id)
        ? current.map((record) => (record.id === id ? updatedRecord : record))
        : [...current, updatedRecord],
    );
  };

  const confirmPayrollPayment = () => {
    if (unpaidRecords.length === 0 || unpaidPayroll <= 0) return;
    const paidAt = new Date().toISOString();
    const lines = activeStaff
      .map((staff) => {
        const staffRecords = unpaidRecords.filter(
          (record) => record.staffId === staff.id,
        );
        const hours = staffRecords.reduce(
          (sum, record) => sum + hoursWorked(record),
          0,
        );
        const hourlyRate = rates[staff.id] ?? 0;
        return {
          staffId: staff.id,
          employeeCode: staff.employeeCode,
          fullName: staff.fullName,
          hours,
          hourlyRate,
          amount: hours * hourlyRate,
        };
      })
      .filter((line) => line.hours > 0);
    const recordDates = unpaidRecords.map((record) => record.date).sort();
    const payment: PayrollPayment = {
      id: unpaidRecords.map((record) => record.id).sort().join("|"),
      paidAt,
      amount: unpaidPayroll,
      hours: unpaidHours,
      employeeCount: lines.length,
      periodFrom: recordDates[0],
      periodTo: recordDates[recordDates.length - 1],
      lines,
    };
    setPaidRecordIds(
      (current) =>
        new Set([...current, ...unpaidRecords.map((record) => record.id)]),
    );
    setPaymentHistory((current) => [payment, ...current]);
    setIsConfirmPaymentOpen(false);
  };

  const exportPayroll = () => {
    const rows = [
      ["Mã nhân viên", "Họ tên", "Giờ làm", "Lương theo giờ", "Thành tiền"],
      ...activeStaff.map((staff) => {
        const hours = unpaidRecords
          .filter((record) => record.staffId === staff.id)
          .reduce((sum, record) => sum + hoursWorked(record), 0);
        const rate = rates[staff.id] ?? 0;
        return [
          staff.employeeCode,
          staff.fullName,
          `${hours}`,
          String(rate),
          String(hours * rate),
        ];
      }),
    ];
    const csv = `\uFEFF${rows
      .map((row) =>
        row
          .map((value) => `"${value.replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\r\n")}`;
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `luong-chua-thanh-toan-${today}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleRefresh = () => {
    setSearch("");
    setWeekOffset(0);
  };

  const moveWeek = (delta: number) =>
    setWeekOffset((offset) => offset + delta);

  return {
    activeStaff,
    activeTab,
    setActiveTab,
    search,
    setSearch,
    weekDays,
    weekShifts,
    todaysShifts,
    todaysRecords,
    filteredStaff,
    rates,
    setRates,
    shiftDraft,
    setShiftDraft,
    editingShiftId,
    setEditingShiftId,
    paymentHistory,
    isConfirmPaymentOpen,
    setIsConfirmPaymentOpen,
    unpaidRecords,
    unpaidPayroll,
    openShiftEditor,
    saveShift,
    deleteShift,
    saveAttendance,
    confirmPayrollPayment,
    exportPayroll,
    handleRefresh,
    moveWeek,
    setWeekOffset,
    getWeekOffsetForDate,
  };
}
