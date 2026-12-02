import type { SuccessResponse } from '@/types/api';
import type { AdminGeneralProfile, UpdateAdminProfileRequest } from '@/types/profile';

let mockProfile: AdminGeneralProfile = {
  adminId: 'admin-test',
  name: 'Admin Test',
  isVerifiedEmail: true,
};

export const profileService = {
  getGeneral: async (): Promise<SuccessResponse<AdminGeneralProfile>> => {
    return {
      statusCode: 200,
      message: 'Lấy hồ sơ thành công',
      result: { ...mockProfile },
    };
  },

  updateGeneral: async (
    data: UpdateAdminProfileRequest,
  ): Promise<SuccessResponse<AdminGeneralProfile>> => {
    mockProfile = { ...mockProfile, name: data.name };
    return {
      statusCode: 200,
      message: 'Cập nhật hồ sơ thành công',
      result: { ...mockProfile },
    };
  },
};
