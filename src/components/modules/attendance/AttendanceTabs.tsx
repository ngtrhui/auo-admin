"use client";

import { FiCalendar, FiClock, FiDollarSign } from "react-icons/fi";
import { cn } from "@/utils/classNames";
import type { AttendanceTab } from "./attendance.types";

const tabs: {
  id: AttendanceTab;
  label: string;
  icon: typeof FiCalendar;
}[] = [
  { id: "schedule", label: "Lịch làm việc", icon: FiCalendar },
  { id: "attendance", label: "Chấm công", icon: FiClock },
  { id: "payroll", label: "Bảng lương", icon: FiDollarSign },
];

export default function AttendanceTabs({
  activeTab,
  onChange,
}: {
  activeTab: AttendanceTab;
  onChange: (tab: AttendanceTab) => void;
}) {
  return (
    <div
      className="flex gap-x-6 overflow-x-auto whitespace-nowrap border-b border-gray/20 px-4 sm:px-6"
      aria-label="Quản lý chấm công"
    >
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={activeTab === id}
          onClick={() => onChange(id)}
          className={cn(
            "relative flex shrink-0 cursor-pointer items-center gap-2 pb-3 pt-4 text-sm font-semibold transition-colors",
            activeTab === id
              ? "text-primary"
              : "text-gray hover:text-black",
          )}
        >
          <Icon className="size-4" aria-hidden />
          {label}
          {activeTab === id ? (
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
            />
          ) : null}
        </button>
      ))}
    </div>
  );
}
