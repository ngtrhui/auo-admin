export type AdminGeneralProfile = {
  adminId: string;
  name: string;
  isVerifiedEmail: boolean;
};

export type UpdateAdminProfileRequest = {
  name: string;
};

export type ChangePasswordRequest = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type ChangePasswordResult = {
  email: string;
  passwordUpdated: boolean;
};
