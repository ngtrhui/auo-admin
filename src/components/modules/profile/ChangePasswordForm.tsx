'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import {
  ProfileSection,
  ProfileSectionFooter,
  ProfileSettingRow,
  profileSectionBodyClass,
} from '@/components/modules/profile/ProfileSettingRow';
import { Button } from '@/components/ui/Button';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { useAdminProfile } from '@/hooks/useAdminProfile';
import { changePasswordSchema, type ChangePasswordInput } from '@/schemas/profile.schema';

const fieldClassName = 'h-11 py-0 text-sm';

export default function ChangePasswordForm() {
  const { changePassword, isChangingPassword } = useAdminProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: ChangePasswordInput) => {
    changePassword.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <ProfileSection
      title="Mật khẩu"
      description="Mật khẩu đăng nhập của tài khoản. Mật khẩu mới cần ít nhất 8 ký tự."
    >
      <form
        className={profileSectionBodyClass}
        onSubmit={handleSubmit(onSubmit)}
      >
        <ProfileSettingRow
          label="Mật khẩu hiện tại"
          htmlFor="admin-current-password"
        >
          <PasswordInput
            {...register('oldPassword')}
            id="admin-current-password"
            placeholder="Nhập mật khẩu hiện tại"
            variant="standard"
            autoComplete="current-password"
            fullWidth
            required
            disabled={isChangingPassword}
            error={errors.oldPassword?.message}
            className={fieldClassName}
          />
        </ProfileSettingRow>
        <ProfileSettingRow
          label="Mật khẩu mới"
          htmlFor="admin-new-password"
        >
          <PasswordInput
            {...register('newPassword')}
            id="admin-new-password"
            placeholder="Nhập mật khẩu mới"
            variant="standard"
            autoComplete="new-password"
            fullWidth
            required
            disabled={isChangingPassword}
            error={errors.newPassword?.message}
            className={fieldClassName}
          />
        </ProfileSettingRow>
        <ProfileSettingRow
          label="Xác nhận mật khẩu"
          htmlFor="admin-confirm-password"
        >
          <PasswordInput
            {...register('confirmPassword')}
            id="admin-confirm-password"
            placeholder="Nhập lại mật khẩu mới"
            variant="standard"
            autoComplete="new-password"
            fullWidth
            required
            disabled={isChangingPassword}
            error={errors.confirmPassword?.message}
            className={fieldClassName}
          />
        </ProfileSettingRow>
        <ProfileSectionFooter>
          <Button
            type="submit"
            size="sm"
            disabled={isChangingPassword}
            loading={isChangingPassword}
          >
            Đổi mật khẩu
          </Button>
        </ProfileSectionFooter>
      </form>
    </ProfileSection>
  );
}
