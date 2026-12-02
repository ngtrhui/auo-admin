'use client';

import AdminProfileForm from '@/components/modules/profile/AdminProfileForm';
import ChangePasswordForm from '@/components/modules/profile/ChangePasswordForm';

export default function AdminProfilePage() {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col pb-12">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-black">Hồ sơ</h1>
        <p className="mt-1 text-sm leading-6 text-gray">
          Thông tin tài khoản và mật khẩu đăng nhập.
        </p>
      </header>

      <div className="mt-6 rounded-xl border border-gray/15 bg-white p-6 sm:p-8">
        <AdminProfileForm />
        <ChangePasswordForm />
      </div>
    </div>
  );
}
