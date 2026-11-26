"use client";

import ListPageTitleToolbar from "@/components/list/ListPageTitleToolbar";
import { Button } from "@/components/ui/Button";
import { FiUserPlus } from "react-icons/fi";
import StaffStatusTabs from "@/components/modules/staff/StaffStatusTabs";
import type { StatusFilter } from "@/components/modules/staff/staff.types";

interface StaffListFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
  total: number;
  activeCount: number;
  inactiveCount: number;
  onCreate: () => void;
}

export default function StaffListFilters({
  search,
  onSearchChange,
  onRefresh,
  statusFilter,
  onStatusFilterChange,
  total,
  activeCount,
  inactiveCount,
  onCreate,
}: StaffListFiltersProps) {
  return (
    <div className="shrink-0">
      <ListPageTitleToolbar
        title="Quản lý nhân viên"
        search={search}
        onSearchChange={onSearchChange}
        searchContainerClassName="w-full md:min-w-0 md:flex-1 md:max-lg:w-auto xl:w-64 xl:flex-none"
        searchPlaceholder="Tìm tên nhân viên..."
        onRefresh={onRefresh}
        containerClassName="xl:flex-row xl:flex-nowrap xl:items-center xl:justify-between"
        className="xl:w-auto xl:shrink-0"
      >
        <Button
          leftIcon={<FiUserPlus className="size-4" />}
          onClick={onCreate}
          className="h-10 w-full sm:w-auto md:shrink-0"
        >
          Cấp tài khoản mới
        </Button>
      </ListPageTitleToolbar>
      <StaffStatusTabs
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
        total={total}
        activeCount={activeCount}
        inactiveCount={inactiveCount}
      />
    </div>
  );
}
