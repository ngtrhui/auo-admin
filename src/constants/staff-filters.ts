
import type { StaffStatus } from "@/components/modules/staff/staff.types";

export const STAFF_STATUS_TABS: ReadonlyArray<{
  id: 'all' | StaffStatus;
  label: string;
}> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'active', label: 'Hoạt động' },
  { id: 'inactive', label: 'Đã vô hiệu hóa' },
];

// export const ADMIN_USER_ROLE_FILTER_OPTIONS = [
//   { value: 'ALL', label: 'Tất cả vai trò' },
//   { value: 'Candidate', label: 'Ứng viên' },
//   { value: 'Employer', label: 'Nhà tuyển dụng' },
// ] as const;
