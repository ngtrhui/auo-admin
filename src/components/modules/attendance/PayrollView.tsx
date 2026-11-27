"use client";

import { useState } from "react";
import { FiCheck, FiDownload } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import Table, { type ColumnDef } from "@/components/ui/Table";
import type { StaffMember } from "@/types/staff";
import type { AttendanceRecord, PayrollPayment } from "./attendance.types";
import {
  formatCurrency,
  formatDate,
  formatHours,
  hoursWorked,
} from "./attendance.utils";

export default function PayrollView({
  staff,
  records,
  rates,
  onRateChange,
  onExport,
  onRequestPayment,
  paymentHistory,
}: {
  staff: StaffMember[];
  records: AttendanceRecord[];
  rates: Record<number, number>;
  onRateChange: (staffId: number, rate: number) => void;
  onExport: () => void;
  onRequestPayment: () => void;
  paymentHistory: PayrollPayment[];
}) {
  const [expandedPaymentId, setExpandedPaymentId] = useState<string | null>(
    null,
  );
  const rows = staff.map((member) => {
    const memberRecords = records.filter(
      (record) => record.staffId === member.id,
    );
    const hours = memberRecords.reduce(
      (sum, record) => sum + hoursWorked(record),
      0,
    );
    const rate = rates[member.id] ?? 0;
    return { id: member.id, member, hours, rate, salary: hours * rate };
  });
  const total = rows.reduce((sum, row) => sum + row.salary, 0);
  const payrollColumns: ColumnDef<(typeof rows)[number]>[] = [
    {
      key: "employee",
      label: <span className="block w-full text-left">Nhân viên</span>,
      align: "left",
      render: ({ member }) => (
        <span className="block text-sm font-semibold text-primary">
          {member.fullName}
        </span>
      ),
    },
    {
      key: "hours",
      label: <span className="block w-full text-right">Giờ công</span>,
      align: "right",
      render: ({ hours }) => `${formatHours(hours)} giờ`,
    },
    {
      key: "rate",
      label: <span className="block w-full text-right">Lương / giờ</span>,
      align: "right",
      render: ({ member, rate }) => (
        <label className="inline-flex items-center gap-2">
          <input
            type="number"
            min="0"
            step="1000"
            value={rate}
            onChange={(event) =>
              onRateChange(member.id, Math.max(0, Number(event.target.value)))
            }
            aria-label={`Lương theo giờ của ${member.fullName}`}
            className="w-32 rounded-lg border border-gray/20 px-3 py-2 text-right text-sm text-primary outline-none focus:border-primary"
          />
          <span className="text-xs text-gray">₫/giờ</span>
        </label>
      ),
    },
    {
      key: "salary",
      label: <span className="block w-full text-right">Thành tiền</span>,
      align: "right",
      cellClassName: "text-sm font-bold text-primary",
      render: ({ salary }) => formatCurrency(salary),
    },
  ];
  const paymentColumns: ColumnDef<PayrollPayment>[] = [
    {
      key: "paidAt",
      label: <span className="block w-full text-left">Ngày thanh toán</span>,
      align: "left",
      render: ({ paidAt }) =>
        formatDate(new Date(paidAt), {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
    },
    {
      key: "period",
      label: <span className="block w-full text-left">Kỳ tính lương</span>,
      align: "left",
      render: ({ periodFrom, periodTo }) => {
        const periodStart = formatDate(new Date(`${periodFrom}T00:00:00`), {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        const periodEnd = formatDate(new Date(`${periodTo}T00:00:00`), {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        return periodStart === periodEnd
          ? periodStart
          : `${periodStart} – ${periodEnd}`;
      },
    },
    {
      key: "employeeCount",
      label: <span className="block w-full text-right">Nhân viên</span>,
      align: "right",
    },
    {
      key: "hours",
      label: <span className="block w-full text-right">Giờ công</span>,
      align: "right",
      render: ({ hours }) => `${formatHours(hours)} giờ`,
    },
    {
      key: "amount",
      label: <span className="block w-full text-right">Đã thanh toán</span>,
      align: "right",
      cellClassName: "font-bold text-primary",
      render: ({ amount }) => formatCurrency(amount),
    },
    {
      key: "details",
      label: <span className="block w-full text-right">Chi tiết</span>,
      align: "right",
      render: (payment) => {
        const isExpanded = expandedPaymentId === payment.id;
        return (
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => setExpandedPaymentId(isExpanded ? null : payment.id)}
            className="text-sm font-semibold text-primary underline-offset-2 hover:underline"
          >
            {isExpanded ? "Thu gọn" : "Xem chi tiết"}
          </button>
        );
      },
    },
  ];
  const paymentLineColumns: ColumnDef<PayrollPayment["lines"][number]>[] = [
    {
      key: "employee",
      label: <span className="block w-full text-left">Nhân viên</span>,
      align: "left",
      render: ({ fullName, employeeCode }) => (
        <>
          <span className="block text-sm font-semibold text-primary">
            {fullName}
          </span>
          <span className="text-xs text-gray">{employeeCode}</span>
        </>
      ),
    },
    {
      key: "hours",
      label: <span className="block w-full text-right">Giờ công</span>,
      align: "right",
      render: ({ hours }) => `${formatHours(hours)} giờ`,
    },
    {
      key: "hourlyRate",
      label: <span className="block w-full text-right">Lương / giờ</span>,
      align: "right",
      render: ({ hourlyRate }) => formatCurrency(hourlyRate),
    },
    {
      key: "amount",
      label: <span className="block w-full text-right">Thành tiền</span>,
      align: "right",
      cellClassName: "font-bold text-primary",
      render: ({ amount }) => formatCurrency(amount),
    },
  ];
  const expandedPayment = paymentHistory.find(
    (payment) => payment.id === expandedPaymentId,
  );
  const tableHeaderClassName =
    "bg-second-gray text-xs uppercase tracking-wide text-gray";

  return (
    <div className="px-4 sm:px-6 py-2">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-bold text-black">
            Lương tích lũy chưa thanh toán
          </h2>
          <p className="mt-1 text-sm text-gray">
            Tổng giờ công hoàn tất được cộng dồn đến khi xác nhận thanh toán.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            leftIcon={<FiDownload className="size-4" />}
            onClick={onExport}
          >
            Xuất CSV
          </Button>
          <Button
            variant="green"
            leftIcon={<FiCheck className="size-4" />}
            onClick={onRequestPayment}
            disabled={total <= 0}
          >
            Xác nhận đã thanh toán
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray/15">
        <Table
          columns={payrollColumns}
          data={rows}
          headerClassName={tableHeaderClassName}
          tableCellClassName="px-4 py-4 text-sm text-primary"
          tableClassName="w-full min-w-[720px] text-left"
        />
        <div className="flex min-w-[720px] justify-end border-t border-gray/15 bg-second-gray px-4 py-4 text-sm font-bold text-primary">
          <span className="mr-8">Tổng lương chưa thanh toán</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      <section className="mt-6">
        <div className="mb-3">
          <h3 className="font-bold text-black">Lịch sử tính lương</h3>
          <p className="mt-1 text-sm text-gray">
            Xem lại từng lần xác nhận thanh toán và chi tiết theo nhân viên.
          </p>
        </div>
        {paymentHistory.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray/20 px-4 py-6 text-center text-sm text-gray">
            Chưa có lịch sử tính lương. Lịch sử sẽ được ghi nhận sau khi xác
            nhận thanh toán.
          </p>
        ) : (
          <>
            <div className="overflow-x-auto rounded-xl border border-gray/15">
              <Table
                columns={paymentColumns}
                data={paymentHistory}
                headerClassName={tableHeaderClassName}
                tableCellClassName="px-4 py-3 text-sm text-primary"
                tableClassName="w-full min-w-[820px] text-left"
              />
            </div>
            {expandedPayment && (
              <div className="mt-3 rounded-lg border border-gray/15 bg-white">
                <p className="px-3 py-2 text-sm font-semibold text-primary">
                  Chi tiết thanh toán ngày{" "}
                  {formatDate(new Date(expandedPayment.paidAt), {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </p>
                <div className="overflow-x-auto">
                  <Table
                    columns={paymentLineColumns}
                    data={expandedPayment.lines}
                    headerClassName="text-xs uppercase tracking-wide text-gray"
                    tableCellClassName="px-3 py-2 text-sm text-primary"
                    tableClassName="w-full min-w-[640px] text-left"
                  />
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
