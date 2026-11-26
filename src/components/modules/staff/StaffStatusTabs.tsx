"use client";

import { STAFF_STATUS_TABS } from "@/constants/staff-filters";
import { cn } from "@/utils/classNames";
import type { StaffStatus } from "@/components/modules/staff/staff.types";

interface StaffStatusTabsProps {
  statusFilter: "all" | StaffStatus;
  onStatusFilterChange: (status: "all" | StaffStatus) => void;
  total: number;
  activeCount: number;
  inactiveCount: number;
}

export default function StaffStatusTabs({
  statusFilter,
  onStatusFilterChange,
  total,
  activeCount,
  inactiveCount,
}: StaffStatusTabsProps) {
  const counts = {
    all: total,
    active: activeCount,
    inactive: inactiveCount,
  };

  return (
    <div className="flex gap-x-6 overflow-x-auto whitespace-nowrap border-b border-gray/20 px-4 sm:px-5">
      {STAFF_STATUS_TABS.map((tab) => {
        const isActive = statusFilter === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onStatusFilterChange(tab.id)}
            className={cn(
              "relative shrink-0 cursor-pointer pb-3 pt-4 text-sm font-semibold transition-colors",
              isActive ? "text-primary" : "text-gray hover:text-black",
            )}
          >
            {`${tab.label} (${counts[tab.id]})`}

            {isActive ? (
              <span
                aria-hidden
                className="bg-primary absolute inset-x-0 bottom-0 h-0.5 rounded-full"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
