"use client";

import type { ColumnDef } from "@/components/ui/table.types";
import { createColumnHelper } from "@/hooks/list/createColumnHelper";
import { useListColumns } from "@/hooks/list/useListColumns";
import { formatStaffDate, STAFF_STATUS_LABELS } from "@/data/staff";
import { cn } from "@/utils/classNames";
import type { StaffMember } from "@/types/staff";
import StaffActionsMenu from "@/components/modules/staff/StaffActionsMenu";

interface UseStaffColumnsParams {
  staff: StaffMember[];
  onEdit: (staff: StaffMember) => void;
  onToggleStatus: (staff: StaffMember) => void;
}

const col = createColumnHelper<StaffMember>();

export function useStaffColumns({
  staff,
  onEdit,
  onToggleStatus,
}: UseStaffColumnsParams): ColumnDef<StaffMember>[] {
  return useListColumns(
    () => [
      col.display("name", {
        label: "Nhân viên",
        width: 200,
        align: "left",
        orderable: true,
        render: (member) => (
          <div className="max-w-full truncate text-left text-sm font-semibold text-black">
            {member.fullName}
          </div>
        ),
      }),

      col.accessor("phone", {
        label: "Số điện thoại",
        width: 140,
        align: "center",
        render: (phone) => (
          <span className="text-sm font-medium text-black">{phone}</span>
        ),
      }),

      col.accessor("hireDate", {
        label: "Ngày vào làm",
        width: 135,
        orderable: true,
        render: (hireDate) => (
          <span className="text-sm text-gray">{formatStaffDate(hireDate)}</span>
        ),
      }),

      col.accessor("resignationDate", {
        label: "Ngày nghỉ việc",
        width: 145,
        orderable: true,
        render: (resignationDate) => (
          <span className="text-sm text-gray">
            {formatStaffDate(resignationDate)}
          </span>
        ),
      }),

      col.display("status", {
        label: "Trạng thái",
        width: 180,
        align: "center",
        render: (member) => {
          const isActive = member.status === "active";

          return (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
                isActive
                  ? "bg-[#EAF6EF] text-[#32845A]"
                  : "bg-[#F2F2F2] text-[#727272]",
              )}
            >
              <span
                className={`size-1.5 rounded-full ${
                  isActive ? "bg-[#3D9A68]" : "bg-[#949494]"
                }`}
              />
              {STAFF_STATUS_LABELS[member.status]}
            </span>
          );
        },
      }),

      col.display("actions", {
        label: "Thao tác",
        align: "center",
        pinned: "right",
        render: (row) => (
          <StaffActionsMenu
            user={row}
            onEdit={onEdit}
            onBlock={onToggleStatus}
            onUnblock={onToggleStatus}
          />
        ),
      }),
    ],
    [staff, onEdit, onToggleStatus],
  );
}
