"use client";

import { FiClock, FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/classNames";
import type { Shift } from "./staff-scheduling.types";
import { dateKey, formatDate, SHIFT_TEMPLATES } from "./staff-scheduling.utils";
import type { StaffMember } from "@/types/staff";

export default function ScheduleView({
  days,
  shifts,
  staff,
  onEdit,
}: {
  days: Date[];
  shifts: Shift[];
  staff: StaffMember[];
  onEdit: (date: string, staffId?: number, label?: Shift["label"]) => void;
}) {
  const shiftLabels = SHIFT_TEMPLATES.map((template) => template.label);

  return (
    <div className="px-4 sm:px-6 py-2">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-black">Lịch làm việc theo tuần</h2>
          <p className="mt-1 text-sm text-gray">
            Chọn ô lịch để thêm hoặc chỉnh sửa ca làm.
          </p>
        </div>
        <Button
          leftIcon={<FiPlus className="size-4" />}
          onClick={() =>
            onEdit(
              dateKey(days.find((day) => day.getDay() !== 0) ?? days[0]),
              undefined,
              "Ca sáng",
            )
          }
        >
          Xếp ca
        </Button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray/15">
        <table className="w-full min-w-[1120px] border-collapse text-left">
          <thead className="bg-second-gray">
            <tr>
              <th className="w-24 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray">
                Ca làm
              </th>
              {days.map((day) => (
                <th
                  key={dateKey(day)}
                  className="min-w-36 px-3 py-3 text-center"
                >
                  <span className="block text-xs font-medium capitalize text-gray">
                    {formatDate(day, { weekday: "short" })}
                  </span>
                  <span
                    className={cn(
                      "mt-1 inline-flex size-7 items-center justify-center rounded-full text-sm font-bold",
                      dateKey(day) === dateKey(new Date())
                        ? "bg-primary text-white"
                        : "text-primary",
                    )}
                  >
                    {day.getDate()}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shiftLabels.map((label) => (
              <tr key={label} className="border-t border-gray/10">
                <th className="px-4 py-3 align-top">
                  <span className="block text-sm font-semibold text-primary">
                    {label}
                  </span>
                </th>
                {days.map((day) => {
                  const key = dateKey(day);
                  const dayShifts = shifts.filter(
                    (item) => item.date === key && item.label === label,
                  );
                  return (
                    <td
                      key={key}
                      className="border-l border-gray/10 p-2 align-top"
                    >
                      <div className="flex min-h-[100px] flex-col gap-2">
                        {dayShifts.map((shift) => {
                          const member = staff.find(
                            (item) => item.id === shift.staffId,
                          );
                          return (
                            <button
                              key={shift.id}
                              type="button"
                              onClick={() => onEdit(key, shift.staffId)}
                              className="flex w-full flex-col items-start rounded-lg border border-primary/10 bg-primary/5 px-2.5 py-2 text-left transition-colors hover:border-primary/30 hover:bg-primary/10"
                              aria-label={`Chỉnh sửa ${shift.label} của ${member?.fullName ?? "nhân viên"}, ${formatDate(day, { weekday: "long", day: "numeric", month: "long" })}`}
                            >
                              <span className="truncate text-xs font-semibold text-primary">
                                {member?.fullName ?? "Nhân viên"}
                              </span>
                              <span className="mt-1 inline-flex items-center gap-1 text-xs text-gray">
                                <FiClock aria-hidden />
                                {shift.start} – {shift.end}
                              </span>
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => onEdit(key, undefined, label)}
                          className="flex min-h-8 w-full items-center justify-center gap-1 rounded-lg border border-dashed border-gray/20 px-2 py-1.5 text-xs text-gray transition-colors hover:border-primary/30 hover:bg-second-gray hover:text-primary"
                        >
                          <FiPlus aria-hidden />
                          Thêm ca
                        </button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-gray">
        <span className="size-2 rounded-full bg-primary" />
        {shifts.length} ca đã được xếp trong tuần
      </div>
    </div>
  );
}
