import type { ReactNode } from 'react';

/** Shared rule for every settings group: one top line, then the same line between rows. */
export const profileSectionBodyClass = 'mt-4 divide-y divide-black/10 border-t border-black/10';

export function ProfileSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="pt-8">
      <h2 className="text-base font-semibold text-black">{title}</h2>
      {description ? <p className="mt-1 text-sm leading-6 text-gray">{description}</p> : null}
      {children}
    </section>
  );
}

export function ProfileSectionFooter({ children }: { children: ReactNode }) {
  return <div className="flex justify-end py-4">{children}</div>;
}

export function ProfileSettingRow({
  label,
  htmlFor,
  description,
  children,
}: {
  label: string;
  htmlFor?: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 py-5 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-start sm:gap-8">
      <div className="sm:pt-3">
        {htmlFor ? (
          <label
            htmlFor={htmlFor}
            className="text-sm font-medium text-black"
          >
            {label}
          </label>
        ) : (
          <p className="text-sm font-medium text-black">{label}</p>
        )}
        {description ? <p className="mt-1 text-sm leading-5 text-gray">{description}</p> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
