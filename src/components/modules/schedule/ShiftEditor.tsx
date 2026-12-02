"use client";

import { FiTrash2, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import type { StaffMember } from "@/types/staff";
import type { ShiftDraft } from "./staff-scheduling.types";
import { SHIFT_TEMPLATES } from "./staff-scheduling.utils";

export default function ShiftEditor({
  draft,
  staff,
  existing,
  onChange,
  onClose,
  onSave,
  onDelete,
}: {
  draft: ShiftDraft;
  staff: StaffMember[];
  existing: boolean;
  onChange: (draft: ShiftDraft) => void;
  onClose: () => void;
  onSave: () => void;
  onDelete: () => void;
}) {
  const invalidTime = draft.start >= draft.end;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="shift-editor-title"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 id="shift-editor-title" className="text-lg font-bold text-black">
              {existing ? "Chỉnh sửa ca làm" : "Xếp ca làm"}
            </h2>
            <p className="mt-1 text-sm text-gray">
              Chọn nhân viên, ngày và thời gian làm việc.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-2 text-gray hover:bg-second-gray"
          >
            <FiX aria-hidden />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-primary sm:col-span-2">
            Nhân viên
            <select
              value={draft.staffId}
              onChange={(event) =>
                onChange({ ...draft, staffId: Number(event.target.value) })
              }
              className="h-11 rounded-lg border border-gray/20 bg-white px-3 outline-none focus:border-primary"
            >
              {staff.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.fullName}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-primary sm:col-span-2">
            Ngày làm
            <input
              type="date"
              value={draft.date}
              onChange={(event) =>
                onChange({ ...draft, date: event.target.value })
              }
              className="h-11 rounded-lg border border-gray/20 px-3 outline-none focus:border-primary"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-primary">
            Tên ca
            <select
              value={draft.label}
              onChange={(event) => {
                const template =
                  SHIFT_TEMPLATES.find(
                    (item) => item.label === event.target.value,
                  ) ?? SHIFT_TEMPLATES[0];
                onChange({
                  ...draft,
                  label: template.label,
                  start: template.start,
                  end: template.end,
                });
              }}
              className="h-11 rounded-lg border border-gray/20 bg-white px-3 outline-none focus:border-primary"
            >
              {SHIFT_TEMPLATES.map((template) => (
                <option key={template.label} value={template.label}>
                  {template.label}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-primary">
              Bắt đầu
              <input
                type="time"
                value={draft.start}
                onChange={(event) =>
                  onChange({ ...draft, start: event.target.value })
                }
                className="h-11 min-w-0 rounded-lg border border-gray/20 px-2 outline-none focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-primary">
              Kết thúc
              <input
                type="time"
                value={draft.end}
                onChange={(event) =>
                  onChange({ ...draft, end: event.target.value })
                }
                className="h-11 min-w-0 rounded-lg border border-gray/20 px-2 outline-none focus:border-primary"
              />
            </label>
          </div>
        </div>
        {invalidTime && (
          <p className="mt-2 text-xs text-coral">
            Giờ kết thúc phải sau giờ bắt đầu.
          </p>
        )}
        <div className="mt-6 flex items-center justify-between gap-3">
          {existing ? (
            <Button
              variant="danger"
              leftIcon={<FiTrash2 className="size-4" />}
              onClick={onDelete}
            >
              Xóa ca
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Hủy</Button>
            <Button onClick={onSave} disabled={invalidTime}>Lưu ca</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
