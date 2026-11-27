"use client";

import ListPageLayout from "@/components/list/ListPageLayout";
import StaffModal from "@/components/modules/staff/StaffModal";

import StaffListFilters from "@/components/modules/staff/StaffListFilters";
import StaffTable from "@/components/modules/staff/StaffTable";
import { Pagination } from "@/components/ui/Pagination";
import { useStaffManagement } from "@/hooks/useStaffManagement";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function StaffManagement() {
  const {
    activeCount,
    currentPage,
    form,
    handleCloseStaffForm,
    handleCreateStaff,
    handleEditStaff,
    handleOrderChange,
    handleRefreshStaff,
    handleToggleStatus,
    inactiveCount,
    isCreateOpen,
    pageItems,
    orderBy,
    orderDirection,
    pageSize,
    search,
    setCurrentPage,
    setForm,
    setIsCreateOpen,
    setPageSize,
    setSearch,
    setStaffToToggle,
    staff,
    staffToEdit,
    staffToToggle,
    setStatusFilter,
    statusFilter,
    totalItems,
    totalPages,
  } = useStaffManagement();

  return (
    <>
      <ListPageLayout
        filters={
          <StaffListFilters
            search={search}
            onRefresh={handleRefreshStaff}
            statusFilter={statusFilter}
            onStatusFilterChange={(value) => {
              setStatusFilter(value);
              setCurrentPage(1);
            }}
            onSearchChange={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
            total={staff.length}
            activeCount={activeCount}
            inactiveCount={inactiveCount}
            onCreate={() => setIsCreateOpen(true)}
          />
        }
        table={
          <StaffTable
            staff={pageItems}
            orderBy={orderBy}
            orderDirection={orderDirection}
            onOrderChange={handleOrderChange}
            onEdit={handleEditStaff}
            onToggleStatus={setStaffToToggle}
          />
        }
        pagination={
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            totalItems={totalItems}
          />
        }
      />
      <StaffModal
        open={isCreateOpen}
        isEditing={staffToEdit !== null}
        form={form}
        setForm={setForm}
        onClose={handleCloseStaffForm}
        onSubmit={handleCreateStaff}
      />
      <ConfirmDialog
        open={staffToToggle !== null}
        title={
          staffToToggle?.status === "active"
            ? "Vô hiệu hóa tài khoản?"
            : "Kích hoạt tài khoản?"
        }
        message={
          staffToToggle?.status === "active"
            ? `Tài khoản của ${staffToToggle?.fullName ?? ""} sẽ không thể đăng nhập sau khi vô hiệu hóa.`
            : `Tài khoản của ${staffToToggle?.fullName ?? ""} sẽ được phép đăng nhập trở lại.`
        }
        confirmText={
          staffToToggle?.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"
        }
        confirmVariant={
          staffToToggle?.status === "active" ? "danger" : "primary"
        }
        onConfirm={handleToggleStatus}
        onCancel={() => setStaffToToggle(null)}
        className="w-[28rem] max-w-[90vw]"
      />
    </>
  );
}
