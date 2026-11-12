"use client";

import ListPageLayout from "@/components/list/ListPageLayout";
import StaffCreateDialog from "@/components/modules/staff/StaffDialog";
import StaffProfileDialog from "@/components/modules/staff/StaffProfileDialog";
import StaffStatusDialog from "@/components/modules/staff/StaffStatusDialog";
import StaffListFilters from "@/components/modules/staff/StaffListFilters";
import StaffTable from "@/components/modules/staff/StaffTable";
import StaffStatusTabs from "@/components/modules/staff/StaffStatusTabs";
import StaffPageHeader from "@/components/modules/staff/StaffPageHeader";
import { Pagination } from "@/components/ui/Pagination";
import { useStaffManagement } from "@/hooks/useStaffManagement";

export default function StaffManagement() {
  const {
    activeCount,
    currentPage,
    form,
    handleCloseStaffForm,
    handleCreateStaff,
    handleEditStaff,
    handleToggleStatus,
    inactiveCount,
    isCreateOpen,
    pageItems,
    pageSize,
    search,
    selectedStaff,
    setCurrentPage,
    setForm,
    setIsCreateOpen,
    setPageSize,
    setSearch,
    setSelectedStaff,
    setStaffToToggle,
    setStatusFilter,
    staff,
    staffToEdit,
    staffToToggle,
    statusFilter,
    totalItems,
    totalPages,
  } = useStaffManagement();

  return (
    <>
      <ListPageLayout
        header={
          <StaffPageHeader
            total={staff.length}
            active={activeCount}
            inactive={inactiveCount}
            onCreate={() => setIsCreateOpen(true)}
          />
        }
        filters={
          <div className="flex items-center justify-between">
            <div className="shrink-0">
              <StaffStatusTabs
                statusFilter={statusFilter}
                onStatusFilterChange={(value) => {
                  setStatusFilter(value);
                  setCurrentPage(1);
                }}
                total={staff.length}
                activeCount={activeCount}
                inactiveCount={inactiveCount}
              />
            </div>
            <div className="shrink-0">
              <StaffListFilters
                search={search}
                onSearchChange={(value) => {
                  setSearch(value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        }
        table={
          <StaffTable
            staff={pageItems}
            onView={setSelectedStaff}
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
      <StaffCreateDialog
        open={isCreateOpen}
        isEditing={staffToEdit !== null}
        form={form}
        setForm={setForm}
        onClose={handleCloseStaffForm}
        onSubmit={handleCreateStaff}
      />
      <StaffProfileDialog
        key={selectedStaff?.id ?? "closed"}
        staff={selectedStaff}
        onClose={() => setSelectedStaff(null)}
      />
      <StaffStatusDialog
        staff={staffToToggle}
        onConfirm={handleToggleStatus}
        onCancel={() => setStaffToToggle(null)}
      />
    </>
  );
}
