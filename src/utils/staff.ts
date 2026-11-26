import type { StaffMember, StaffStatus } from "@/types/staff";

export type StaffRowAction =
  | "edit"
  | "block"
  | "unblock";

export function getStaffRowActions(
  user: Pick<StaffMember, "status">,
): StaffRowAction[] {
  const status: StaffStatus = user.status;
  return status === "active"
    ? ["edit", "block"]
    : ["edit", "unblock"];
}
