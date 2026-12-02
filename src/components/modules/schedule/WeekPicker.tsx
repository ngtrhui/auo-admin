"use client";

import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { DatePickerField } from "@/components/ui/DatePickerField";
import { dateKey } from "./staff-scheduling.utils";

export default function WeekPicker({
  days,
  onPrevious,
  onNext,
  onToday,
  onSelectDate,
}: {
  days: Date[];
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onSelectDate: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-1">
      <Button
        variant="outline"
        size="sm"
        onClick={onToday}
        className="h-9 px-3"
      >
        Tuần này
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={onPrevious}
        aria-label="Tuần trước"
      >
        <FiArrowLeft aria-hidden />
      </Button>
      <DatePickerField
        label="Tuần bắt đầu"
        labelClassName="sr-only"
        value={dateKey(days[0])}
        onChange={onSelectDate}
        containerClassName="w-36 shrink-0"
        className="h-9 px-2 py-1 text-xs"
      />
      <Button
        type="button"
        variant="ghost"
        onClick={onNext}
        aria-label="Tuần sau"
      >
        <FiArrowRight aria-hidden />
      </Button>
    </div>
  );
}
