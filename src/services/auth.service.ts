import { API_CONFIG } from '@/config/api-config';
import axiosInstance from '@/lib/axiosInstance';
import type { SuccessResponse } from '@/types/api';
import type { ChangePasswordRequest, ChangePasswordResult } from '@/types/profile';

export const authService = {
  changePassword: async (
    data: ChangePasswordRequest,
  ): Promise<SuccessResponse<ChangePasswordResult>> => {
    const response = await axiosInstance.post(API_CONFIG.ENDPOINTS.AUTH.CHANGE_PASSWORD, data);
    return response.data;
  },
};
