"use client";

import ListPageTitleToolbar from "@/components/list/ListPageTitleToolbar";
import WeekPicker from "./WeekPicker";

export default function AttendanceListFilters({
  days,
  onPrevious,
  onNext,
  onToday,
  onSelectDate,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  days: Date[];
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelectDate: (value: string) => void;
}) {
  return (
    <ListPageTitleToolbar
      title="Quản lý chấm công"
      searchPlaceholder="Tìm tên hoặc mã nhân viên..."
      searchContainerClassName="w-full md:min-w-0 md:flex-1 md:max-lg:w-auto xl:w-64 xl:flex-none"
      containerClassName="xl:flex-row xl:flex-nowrap xl:items-center xl:justify-between"
      className="xl:w-auto xl:shrink-0"
      trailing={
        <WeekPicker
          days={days}
          onPrevious={onPrevious}
          onNext={onNext}
          onToday={onToday}
          onSelectDate={onSelectDate}
        />
      }
    />
  );
}
