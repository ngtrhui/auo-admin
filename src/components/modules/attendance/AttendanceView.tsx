"use client";

import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import Table, { type ColumnDef } from "@/components/ui/Table";
import type { StaffMember } from "@/types/staff";
import type { AttendanceRecord, Shift } from "./attendance.types";
import { formatHours, parseTime } from "./attendance.utils";

export default function AttendanceView({
  staff,
  shifts,
  records,
  onSave,
}: {
  staff: StaffMember[];
  shifts: Shift[];
  records: AttendanceRecord[];
  onSave: (staffId: number, checkIn: string, checkOut: string | null) => void;
}) {
  const [drafts, setDrafts] = useState<
    Record<number, { checkIn: string; checkOut: string }>
  >({});
  const completed = records.filter((record) => record.checkOut).length;
  const rows = staff.map((member) => {
    const record = records.find((item) => item.staffId === member.id);
    const shift = shifts.find((item) => item.staffId === member.id);
    const checkIn =
      drafts[member.id]?.checkIn ?? record?.checkIn ?? shift?.start ?? "";
    const checkOut =
      drafts[member.id]?.checkOut ??
      (record ? (record.checkOut ?? "") : (shift?.end ?? ""));
    const invalidTime = Boolean(checkOut && checkOut <= checkIn);
    const previewHours =
      checkIn && checkOut && !invalidTime
        ? (parseTime(checkOut) - parseTime(checkIn)) / 60
        : 0;

    return {
      id: member.id,
      member,
      record,
      shift,
      checkIn,
      checkOut,
      invalidTime,
      previewHours,
    };
  });
  const columns: ColumnDef<(typeof rows)[number]>[] = [
    {
      key: "employee",
      label: <span className="block w-full text-left">Nhân viên</span>,
      align: "left",
      render: ({ member }) => (
        <>
          <span className="block text-sm font-semibold text-primary">
            {member.fullName}
          </span>
          <span className="text-xs text-gray">{member.employeeCode}</span>
        </>
      ),
    },
    {
      key: "shift",
      label: <span className="block w-full text-left">Ca làm</span>,
      align: "left",
      render: ({ shift }) =>
        shift ? (
          `${shift.start} – ${shift.end}`
        ) : (
          <span className="text-gray">Chưa xếp ca</span>
        ),
    },
    {
      key: "checkIn",
      label: <span className="block w-full text-left">Giờ vào</span>,
      align: "left",
      render: ({ member, checkIn, checkOut }) => (
        <input
          aria-label={`Giờ vào ca của ${member.fullName}`}
          type="time"
          value={checkIn}
          onChange={(event) =>
            setDrafts((current) => ({
              ...current,
              [member.id]: { checkIn: event.target.value, checkOut },
            }))
          }
          className="h-10 rounded-lg border border-gray/20 bg-white px-2 text-sm text-primary outline-none focus:border-primary"
        />
      ),
    },
    {
      key: "checkOut",
      label: <span className="block w-full text-left">Giờ ra</span>,
      align: "left",
      render: ({ member, checkIn, checkOut }) => (
        <input
          aria-label={`Giờ ra ca của ${member.fullName}`}
          type="time"
          value={checkOut}
          onChange={(event) =>
            setDrafts((current) => ({
              ...current,
              [member.id]: { checkIn, checkOut: event.target.value },
            }))
          }
          className="h-10 rounded-lg border border-gray/20 bg-white px-2 text-sm text-primary outline-none focus:border-primary"
        />
      ),
    },
    {
      key: "hours",
      label: <span className="block w-full text-left">Giờ công</span>,
      align: "left",
      render: ({ previewHours }) =>
        previewHours ? `${formatHours(previewHours)} giờ` : "—",
    },
    {
      key: "status",
      label: <span className="block w-full text-right">Trạng thái</span>,
      align: "right",
      render: ({ member, record, checkIn, checkOut, invalidTime }) => (
        <div className="flex items-center justify-end gap-2">
          {invalidTime && (
            <span className="text-xs text-coral">Giờ ra phải sau giờ vào</span>
          )}
          {record?.checkOut && !invalidTime ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green/10 px-3 py-1.5 text-xs font-semibold text-green">
              <FiCheck aria-hidden /> Đã chấm
            </span>
          ) : (
            <span className="rounded-full bg-orange/10 px-3 py-1.5 text-xs font-semibold text-orange">
              {record ? "Chưa có giờ ra" : "Chưa chấm"}
            </span>
          )}
          <Button
            size="sm"
            onClick={() => onSave(member.id, checkIn, checkOut || null)}
            disabled={!checkIn || invalidTime}
          >
            Lưu giờ công
          </Button>
        </div>
      ),
    },
  ];
  const headerClassName =
    "bg-second-gray text-xs uppercase tracking-wide text-gray";

  return (
    <div className="px-4 sm:px-6 py-2">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-bold text-black">Chấm công hôm nay</h2>
          <p className="mt-1 text-sm text-gray">
            Ghi nhận giờ vào và giờ tan ca cho từng nhân viên.
          </p>
        </div>
        <div className="rounded-lg bg-green/10 px-3 py-2 text-xs font-semibold text-green">
          {completed}/{staff.length} ca đã hoàn tất
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray/15">
        <Table
          columns={columns}
          data={rows}
          headerClassName={headerClassName}
          tableCellClassName="px-4 py-4 text-sm text-primary"
          tableClassName="w-full min-w-[920px] text-left"
        />
      </div>
    </div>
  );
}
