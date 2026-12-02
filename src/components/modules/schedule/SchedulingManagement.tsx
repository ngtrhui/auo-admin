"use client";

import ListPageLayout from "@/components/list/ListPageLayout";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useStaffScheduling } from "@/hooks/useStaffScheduling";
import ScheduleFilters from "./ScheduleFilters";
import SchedulePayrollTabs from "./SchedulePayrollTabs";
import ScheduleView from "./ScheduleView";
import PayrollView from "./PayrollView";
import ShiftEditor from "./ShiftEditor";
import { formatCurrency } from "./staff-scheduling.utils";

export default function StaffSchedulingManagement() {
  const {
    activeStaff,
    activeTab,
    setActiveTab,
    search,
    setSearch,
    weekDays,
    weekShifts,
    filteredStaff,
    rates,
    setRates,
    shiftDraft,
    setShiftDraft,
    editingShiftId,
    setEditingShiftId,
    paymentHistory,
    isConfirmPaymentOpen,
    setIsConfirmPaymentOpen,
    unpaidShifts,
    unpaidPayroll,
    openShiftEditor,
    saveShift,
    deleteShift,
    confirmPayrollPayment,
    exportPayroll,
    handleRefresh,
    moveWeek,
    setWeekOffset,
    getWeekOffsetForDate,
  } = useStaffScheduling();

  return (
    <>
      <ListPageLayout
        filters={
          <>
            <ScheduleFilters
              search={search}
              onSearchChange={setSearch}
              onRefresh={handleRefresh}
              days={weekDays}
              onPrevious={() => moveWeek(-1)}
              onNext={() => moveWeek(1)}
              onToday={() => setWeekOffset(0)}
              onSelectDate={(value) =>
                setWeekOffset(getWeekOffsetForDate(value))
              }
            />
            <SchedulePayrollTabs activeTab={activeTab} onChange={setActiveTab} />
          </>
        }
        table={
          <div className="min-h-0 flex-1 overflow-y-auto">
            {activeTab === "schedule" && (
              <ScheduleView
                days={weekDays}
                shifts={weekShifts}
                staff={activeStaff}
                onEdit={openShiftEditor}
              />
            )}
            {activeTab === "payroll" && (
              <PayrollView
                staff={filteredStaff}
                shifts={unpaidShifts}
                rates={rates}
                onRateChange={(staffId, rate) =>
                  setRates((current) => ({ ...current, [staffId]: rate }))
                }
                onExport={exportPayroll}
                onRequestPayment={() => setIsConfirmPaymentOpen(true)}
                paymentHistory={paymentHistory}
              />
            )}
          </div>
        }
      />

      {shiftDraft && (
        <ShiftEditor
          draft={shiftDraft}
          staff={activeStaff}
          existing={editingShiftId !== null}
          onChange={setShiftDraft}
          onClose={() => {
            setEditingShiftId(null);
            setShiftDraft(null);
          }}
          onSave={saveShift}
          onDelete={deleteShift}
        />
      )}
      <ConfirmDialog
        open={isConfirmPaymentOpen}
        title="Xác nhận thanh toán lương?"
        message={`Xác nhận đã thanh toán ${formatCurrency(unpaidPayroll)} cho ${new Set(unpaidShifts.map((shift) => shift.staffId)).size} nhân viên? Các ca đã qua này sẽ được đánh dấu đã thanh toán và không cộng vào số dư tiếp theo.`}
        confirmText="Đã thanh toán"
        confirmVariant="green"
        confirmDisabled={unpaidPayroll <= 0}
        onConfirm={confirmPayrollPayment}
        onCancel={() => setIsConfirmPaymentOpen(false)}
      />
    </>
  );
}
