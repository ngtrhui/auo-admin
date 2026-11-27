"use client";

import Table from "@/components/ui/Table";
import { useStaffColumns } from "@/hooks/useStaffColumns";

import type { StaffMember } from "./staff.types";

interface StaffTableProps {
  staff: StaffMember[];
  orderBy?: string;
  orderDirection?: "asc" | "desc";
  onOrderChange: (orderBy: string, orderDirection: "asc" | "desc") => void;
  onEdit: (staff: StaffMember) => void;
  onToggleStatus: (staff: StaffMember) => void;
}

export default function StaffTable({
  staff,
  orderBy,
  orderDirection,
  onOrderChange,
  onEdit,
  onToggleStatus,
}: StaffTableProps) {
  const columns = useStaffColumns({
    staff,
    onEdit,
    onToggleStatus,
  });

  return (
    <div className="min-h-0 flex-1">
      <Table
        columns={columns}
        data={staff}
        orderBy={orderBy}
        orderDirection={orderDirection}
        onOrderChange={onOrderChange}
        tableClassName="w-full"
        scrollContainerClassName="h-full"
      />
    </div>
  );
}
