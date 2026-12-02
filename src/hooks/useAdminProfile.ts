'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

import { showToast } from '@/components/ui/Toaster';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import type { ChangePasswordRequest, UpdateAdminProfileRequest } from '@/types/profile';
import { getErrorMessage } from '@/utils/helper';

export const ADMIN_PROFILE_QUERY_KEY = 'admin-profile';

export function useAdminProfile() {
  const queryClient = useQueryClient();
  const { update } = useSession();

  const query = useQuery({
    queryKey: [ADMIN_PROFILE_QUERY_KEY],
    queryFn: async () => {
      const response = await profileService.getGeneral();
      return response.result;
    },
  });

  const updateProfile = useMutation({
    mutationFn: (data: UpdateAdminProfileRequest) => profileService.updateGeneral(data),
    onSuccess: async (response) => {
      queryClient.setQueryData([ADMIN_PROFILE_QUERY_KEY], response.result);
      try {
        await update({ user: { name: response.result.name } });
      } catch (error) {
        console.error('Failed to sync session name', error);
      }
      showToast('success', response.message || 'Cập nhật hồ sơ thành công');
    },
    onError: (error: unknown) => {
      showToast('error', getErrorMessage(error, 'Cập nhật hồ sơ thất bại'));
    },
  });

  const changePassword = useMutation({
    mutationFn: (data: ChangePasswordRequest) => authService.changePassword(data),
    onSuccess: (response) => {
      showToast('success', response.message || 'Đổi mật khẩu thành công');
    },
    onError: (error: unknown) => {
      showToast('error', getErrorMessage(error, 'Đổi mật khẩu thất bại'));
    },
  });

  return {
    profile: query.data,
    isProfileLoading: query.isLoading,
    isProfileError: query.isError,
    profileError: query.error,
    refetchProfile: query.refetch,
    updateProfile,
    isUpdatingProfile: updateProfile.isPending,
    changePassword,
    isChangingPassword: changePassword.isPending,
  };
}
