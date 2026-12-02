import type { Metadata } from 'next';

import AdminProfilePage from '@/components/modules/profile/AdminProfilePage';

export const metadata: Metadata = {
  title: 'Hồ sơ',
  description: 'Xem và cập nhật hồ sơ quản trị, đổi mật khẩu đăng nhập.',
};

export default function ProfilePage() {
  return <AdminProfilePage />;
}
