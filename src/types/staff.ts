
export type StatusFilter = "all" | StaffStatus;
export type StaffStatus = "active" | "inactive";

export type StaffMember = {
  id: number;
  userId: number;
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  status: StaffStatus;
  position: string;
  hireDate: string;
  resignationDate: string | null;
  createdAt: string;
  updatedAt: string;
};

export type StaffForm = Pick<
  StaffMember,
  | "employeeCode"
  | "fullName"
  | "email"
  | "phone"
  | "gender"
  | "dateOfBirth"
  | "position"
  | "hireDate"
> & {
  password: string;
};

export type StaffEditableFields = Pick<
  StaffMember,
  | "employeeCode"
  | "fullName"
  | "email"
  | "phone"
  | "gender"
  | "dateOfBirth"
  | "position"
  | "hireDate"
  | "resignationDate"
>;
