"use client";

import {
  HiOutlinePencilSquare,
  HiOutlineEllipsisVertical,
  HiOutlineLockClosed,
  HiOutlineLockOpen,
} from "react-icons/hi2";

import { Button } from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/Tooltip";
import { cn } from "@/utils/classNames";
import { getStaffRowActions, type StaffRowAction } from "@/utils/staff";
import type { StaffMember } from "@/types/staff";

interface StaffActionsMenuProps {
  user: StaffMember;
  isDisabled?: boolean;
  onEdit: (user: StaffMember) => void;
  onBlock: (user: StaffMember) => void;
  onUnblock: (user: StaffMember) => void;
}

const ACTION_CONFIG: Record<
  StaffRowAction,
  { label: string; icon: typeof HiOutlineLockClosed; danger?: boolean }
> = {
  edit: { label: "Chỉnh sửa", icon: HiOutlinePencilSquare },
  block: { label: "Khóa", icon: HiOutlineLockClosed },
  unblock: { label: "Mở khóa", icon: HiOutlineLockOpen },
};

export default function StaffActionsMenu({
  user,
  isDisabled = false,
  onEdit,
  onBlock,
  onUnblock,
}: StaffActionsMenuProps) {
  const handlers: Record<StaffRowAction, (user: StaffMember) => void> = {
    edit: onEdit,
    block: onBlock,
    unblock: onUnblock,
  };

  const actions = getStaffRowActions(user);

  return (
    <Dropdown
      usePortal
      align="right"
      showArrow={false}
      ariaLabel={`Thao tác với ${user.email}`}
      containerClassName="inline-flex"
      className="min-w-48 py-1"
      trigger={({ triggerProps }) => (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <Button
                type="button"
                variant="transparent"
                className="text-gray hover:text-black h-auto p-1"
                disabled={isDisabled}
                aria-label={`Thao tác với ${user.email}`}
                {...triggerProps}
              >
                <HiOutlineEllipsisVertical className="size-5" />
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent side="top">Thao tác</TooltipContent>
        </Tooltip>
      )}
    >
      {actions.map((action) => {
        const config = ACTION_CONFIG[action];
        const Icon = config.icon;
        return (
          <button
            key={action}
            type="button"
            role="menuitem"
            className={cn(
              "flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray/10",
              config.danger ? "text-coral" : "text-black",
            )}
            onClick={() => handlers[action](user)}
          >
            <Icon className="size-4 shrink-0" />
            {config.label}
          </button>
        );
      })}
    </Dropdown>
  );
}
