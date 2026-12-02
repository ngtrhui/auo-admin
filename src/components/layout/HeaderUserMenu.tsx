"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { HiOutlinePower, HiOutlineUser } from "react-icons/hi2";
import Dropdown from "@/components/ui/Dropdown";
import { showToast } from "@/components/ui/Toaster";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { isNavItemActive } from "@/config/sidebar-nav";
import { signOutToLogin } from "@/lib/sign-out";
import { unregisterWebPush } from "@/lib/web-push/unsubscribe";
import { cn } from "@/utils/classNames";
import { getInitials } from "@/utils/helper";

export function HeaderUserMenu() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  const displayName = user?.name?.trim() || user?.role || "Admin";
  const phone = user?.phone?.trim() || "";
  const [isSigningOut, setIsSigningOut] = useState(false);

  const onSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      // Best-effort: never block logout if push cleanup hangs or fails
      await Promise.race([
        unregisterWebPush().catch((error) => {
          console.error("Failed to unregister web push on logout", error);
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 2000)),
      ]);
      await signOutToLogin();
      showToast("success", "Đăng xuất thành công");
    } catch {
      showToast("error", "Đăng xuất thất bại. Vui lòng thử lại.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <Dropdown
      placement="bottom"
      align="right"
      usePortal
      showArrow={false}
      ariaLabel="Tài khoản"
      className="w-64"
      trigger={({ triggerProps }) => (
        <Button
          variant="transparent"
          size="sm"
          aria-label={displayName}
          className="size-11 rounded-full p-0 text-black hover:bg-primary-light/50"
          disabled={isSigningOut}
          {...triggerProps}
        >
          <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-light text-xs font-semibold text-primary">
            {user?.avatar ? (
              <ImageWithFallback
                src={user.avatar}
                alt={displayName}
                width={36}
                height={36}
                className="size-full object-cover"
              />
            ) : (
              <span>{getInitials(displayName)}</span>
            )}
          </div>
        </Button>
      )}
    >
      <div className="flex w-full flex-col py-1">
        <div className="px-3 py-2">
          <p className="truncate text-sm font-semibold text-black">
            {displayName}
          </p>
          {phone ? <p className="truncate text-xs text-gray">{phone}</p> : null}
        </div>
        <div className="my-1 border-t border-gray/15" />
        <Link
          href="/ho-so"
          role="menuitem"
          aria-disabled={isSigningOut}
          tabIndex={isSigningOut ? -1 : undefined}
          className={cn(
            "mx-1 flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-black transition-colors hover:bg-black/5",
            isNavItemActive(pathname, "/profile") && "bg-black/5",
            isSigningOut && "pointer-events-none opacity-50",
          )}
        >
          <HiOutlineUser className="size-4 shrink-0 text-gray" />
          Hồ sơ
        </Link>
        <div className="my-1 border-t border-gray/15" />
        <button
          type="button"
          role="menuitem"
          disabled={isSigningOut}
          className="mx-1 flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm text-black transition-colors hover:bg-black/5 disabled:opacity-50 cursor-pointer"
          onClick={() => void onSignOut()}
        >
          <HiOutlinePower className="size-4 shrink-0 text-gray" />
          {isSigningOut ? "Đang đăng xuất" : "Đăng xuất"}
        </button>
      </div>
    </Dropdown>
  );
}
