"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  ProfileSection,
  ProfileSectionFooter,
  ProfileSettingRow,
  profileSectionBodyClass,
} from "@/components/modules/profile/ProfileSettingRow";
import { useAdminProfile } from "@/hooks/useAdminProfile";
import {
  adminProfileSchema,
  type AdminProfileInput,
} from "@/schemas/profile.schema";
import { getErrorMessage, getInitials } from "@/utils/helper";

const fieldClassName = "h-11 py-0 text-sm";

export default function AdminProfileForm() {
  const { data: session } = useSession();
  const {
    profile,
    isProfileLoading,
    isProfileError,
    profileError,
    refetchProfile,
    updateProfile,
    isUpdatingProfile,
  } = useAdminProfile();

  const email = session?.user?.email ?? "";
  const phone = session?.user?.phone?.trim() ?? "";
  const savedName = profile?.name ?? session?.user?.name ?? "";

  return (
    <div>
      <div className="flex items-center gap-4 pb-2">
        {isProfileLoading ? (
          <>
            <Skeleton className="size-14 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
          </>
        ) : (
          <>
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-light text-base font-semibold text-primary">
              {getInitials(savedName || email)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-black">
                {savedName || "Admin"}
              </p>
              <p className="truncate text-sm text-gray">{email || "—"}</p>
            </div>
          </>
        )}
      </div>

      {isProfileError ? (
        <p className="mt-4 text-sm text-coral">
          {getErrorMessage(profileError, "Không tải được hồ sơ")}{" "}
          <button
            type="button"
            className="font-semibold underline underline-offset-2"
            onClick={() => void refetchProfile()}
          >
            Thử lại
          </button>
        </p>
      ) : null}

      <ProfileSection
        title="Tài khoản"
        description="Thông tin tài khoản của người dùng, gồm họ tên, số điện thoại và vai trò."
      >
        {isProfileLoading ? (
          <div className={profileSectionBodyClass}>
            <ProfileRowsSkeleton />
          </div>
        ) : (
          <ProfileNameForm
            key={savedName}
            defaultName={savedName}
            phone={phone}
            isVerifiedEmail={profile?.isVerifiedEmail}
            isSaving={isUpdatingProfile}
            onSubmit={(name) => updateProfile.mutate({ name })}
          />
        )}
      </ProfileSection>
    </div>
  );
}

function ProfileNameForm({
  defaultName,
  phone,
  isSaving,
  onSubmit,
}: {
  defaultName: string;
  phone: string;
  isVerifiedEmail?: boolean;
  isSaving: boolean;
  onSubmit: (name: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<AdminProfileInput>({
    resolver: zodResolver(adminProfileSchema),
    defaultValues: { name: defaultName },
  });

  return (
    <form
      className={profileSectionBodyClass}
      onSubmit={handleSubmit((data) => onSubmit(data.name))}
    >
      <ProfileSettingRow label="Họ tên" htmlFor="admin-profile-name">
        <Input
          {...register("name")}
          id="admin-profile-name"
          placeholder="Họ và tên"
          variant="standard"
          autoComplete="name"
          fullWidth
          required
          disabled={isSaving}
          error={errors.name?.message}
          className={fieldClassName}
        />
      </ProfileSettingRow>
      <ProfileSettingRow label="Số điện thoại">
        <p className="flex min-h-11 items-center text-sm text-black">
          {phone || "—"}
        </p>
      </ProfileSettingRow>

      <ProfileSectionFooter>
        <Button
          type="submit"
          size="sm"
          disabled={!isDirty || isSaving}
          loading={isSaving}
        >
          Lưu thay đổi
        </Button>
      </ProfileSectionFooter>
    </form>
  );
}

function ProfileRowsSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          className="grid gap-3 py-5 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-center"
        >
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-11 w-full" />
        </div>
      ))}
    </>
  );
}
