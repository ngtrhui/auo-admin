"use client";

import ListPageLayout from "@/components/list/ListPageLayout";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useAttendanceManagement } from "@/hooks/useAttendanceManagement";
import AttendanceListFilters from "./AttendanceListFilters";
import AttendanceTabs from "./AttendanceTabs";
import ScheduleView from "./ScheduleView";
import AttendanceView from "./AttendanceView";
import PayrollView from "./PayrollView";
import ShiftEditor from "./ShiftEditor";
import { formatCurrency } from "./attendance.utils";

export default function AttendanceManagement() {
  const {
    activeStaff,
    activeTab,
    setActiveTab,
    search,
    setSearch,
    weekDays,
    weekShifts,
    todaysShifts,
    todaysRecords,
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
    unpaidRecords,
    unpaidPayroll,
    openShiftEditor,
    saveShift,
    deleteShift,
    saveAttendance,
    confirmPayrollPayment,
    exportPayroll,
    handleRefresh,
    moveWeek,
    setWeekOffset,
    getWeekOffsetForDate,
  } = useAttendanceManagement();

  return (
    <>
      <ListPageLayout
        filters={
          <>
            <AttendanceListFilters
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
            <AttendanceTabs activeTab={activeTab} onChange={setActiveTab} />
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
            {activeTab === "attendance" && (
              <AttendanceView
                staff={filteredStaff}
                shifts={todaysShifts}
                records={todaysRecords}
                onSave={saveAttendance}
              />
            )}
            {activeTab === "payroll" && (
              <PayrollView
                staff={filteredStaff}
                records={unpaidRecords}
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
        message={`Xác nhận đã thanh toán ${formatCurrency(unpaidPayroll)} cho ${new Set(unpaidRecords.map((record) => record.staffId)).size} nhân viên? Các giờ công này sẽ được đánh dấu đã thanh toán và không cộng vào số dư tiếp theo.`}
        confirmText="Đã thanh toán"
        confirmVariant="green"
        confirmDisabled={unpaidPayroll <= 0}
        onConfirm={confirmPayrollPayment}
        onCancel={() => setIsConfirmPaymentOpen(false)}
      />
    </>
  );
}
