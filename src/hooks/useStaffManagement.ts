"use client";

import { useMemo, useState, type FormEvent } from "react";

import { showToast } from "@/components/ui/Toaster";
import { EMPTY_STAFF_FORM, getTodayDate, INITIAL_STAFF } from "@/data/staff";
import { useClientPagination } from "@/hooks/list/useClientPagination";
import type {
  StaffEditableFields,
  StaffForm,
  StaffMember,
  StaffStatus,
  StatusFilter,
} from "@/types/staff";

export function useStaffManagement() {
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [orderBy, setOrderBy] = useState<string>();
  const [orderDirection, setOrderDirection] = useState<"asc" | "desc">("asc");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [form, setForm] = useState<StaffForm>(EMPTY_STAFF_FORM);
  const [staffToEdit, setStaffToEdit] = useState<StaffMember | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [staffToToggle, setStaffToToggle] = useState<StaffMember | null>(null);

  const activeCount = staff.filter(
    (member) => member.status === "active",
  ).length;
  const inactiveCount = staff.length - activeCount;

  const filteredStaff = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("vi");

    return staff.filter((member) => {
      const matchesSearch =
        !normalizedSearch ||
        [
          member.fullName,
          member.email,
          member.phone,
          member.employeeCode,
          String(member.id),
          String(member.userId),
          member.position,
        ]
          .join(" ")
          .toLocaleLowerCase("vi")
          .includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "all" || member.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, staff, statusFilter]);

  const sortedStaff = useMemo(() => {
    if (!orderBy) return filteredStaff;

    const direction = orderDirection === "asc" ? 1 : -1;
    return [...filteredStaff].sort((left, right) => {
      switch (orderBy) {
        case "name":
          return (
            left.fullName.localeCompare(right.fullName, "vi", {
              sensitivity: "base",
            }) * direction
          );
        case "hireDate":
          return left.hireDate.localeCompare(right.hireDate) * direction;
        case "resignationDate":
          if (left.resignationDate === null) {
            return right.resignationDate === null ? 0 : 1;
          }
          if (right.resignationDate === null) return -1;
          return (
            left.resignationDate.localeCompare(right.resignationDate) *
            direction
          );
        default:
          return 0;
      }
    });
  }, [filteredStaff, orderBy, orderDirection]);

  const { pageItems, totalItems, totalPages } = useClientPagination(
    sortedStaff,
    currentPage,
    pageSize,
  );

  const handleOrderChange = (
    nextOrderBy: string,
    nextOrderDirection: "asc" | "desc",
  ) => {
    setOrderBy(nextOrderBy);
    setOrderDirection(nextOrderDirection);
  };

  const handleUpdateStaff = (staffId: number, updates: StaffEditableFields) => {
    const email = updates.email.trim().toLocaleLowerCase("vi");
    if (
      staff.some(
        (member) =>
          member.id !== staffId &&
          member.email.toLocaleLowerCase("vi") === email,
      )
    ) {
      showToast(
        "error",
        "Email này đã được sử dụng cho một tài khoản nhân viên.",
      );
      return false;
    }

    const employeeCode = updates.employeeCode.trim();
    if (
      staff.some(
        (member) =>
          member.id !== staffId &&
          member.employeeCode.toLocaleLowerCase("vi") ===
            employeeCode.toLocaleLowerCase("vi"),
      )
    ) {
      showToast("error", "Mã nhân viên này đã được sử dụng.");
      return false;
    }

    const currentStaff = staff.find((member) => member.id === staffId);
    if (!currentStaff) {
      showToast("error", "Không tìm thấy nhân viên cần cập nhật.");
      return false;
    }

    const updatedStaff: StaffMember = {
      ...currentStaff,
      ...updates,
      employeeCode,
      fullName: updates.fullName.trim(),
      email,
      phone: updates.phone.trim(),
      position: updates.position.trim(),
      updatedAt: getTodayDate(),
    };

    setStaff((currentStaff) =>
      currentStaff.map((member) =>
        member.id === staffId ? updatedStaff : member,
      ),
    );
    setSelectedStaff((current) =>
      current?.id === staffId ? updatedStaff : current,
    );
    showToast("success", "Đã cập nhật thông tin người dùng staff.");
    return true;
  };

  const handleCreateStaff = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (staffToEdit) {
      if (!form.dateOfBirth || !form.hireDate) {
        showToast("error", "Vui lòng nhập ngày sinh và ngày vào làm.");
        return;
      }

      const saved = handleUpdateStaff(staffToEdit.id, {
        employeeCode: form.employeeCode,
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        gender: form.gender,
        dateOfBirth: form.dateOfBirth,
        position: form.position,
        hireDate: form.hireDate,
        resignationDate: staffToEdit.resignationDate,
      });
      if (saved) {
        setIsCreateOpen(false);
        setStaffToEdit(null);
        setForm(EMPTY_STAFF_FORM);
      }
      return;
    }

    const email = form.email.trim().toLocaleLowerCase("vi");
    if (
      staff.some((member) => member.email.toLocaleLowerCase("vi") === email)
    ) {
      showToast(
        "error",
        "Email này đã được sử dụng cho một tài khoản nhân viên.",
      );
      return;
    }

    const employeeCode = form.employeeCode.trim();
    if (
      staff.some(
        (member) =>
          member.employeeCode.toLocaleLowerCase("vi") ===
          employeeCode.toLocaleLowerCase("vi"),
      )
    ) {
      showToast("error", "Mã nhân viên này đã được sử dụng.");
      return;
    }

    const createdAt = getTodayDate();
    const nextId =
      staff.reduce((largestId, member) => Math.max(largestId, member.id), 0) +
      1;
    const newStaff: StaffMember = {
      id: nextId,
      userId: nextId,
      employeeCode,
      fullName: form.fullName.trim(),
      email,
      phone: form.phone.trim(),
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      position: form.position.trim(),
      status: "active",
      hireDate: form.hireDate,
      resignationDate: null,
      createdAt,
      updatedAt: createdAt,
    };

    setStaff((currentStaff) => [newStaff, ...currentStaff]);
    setStatusFilter("all");
    setSearch("");
    setCurrentPage(1);
    setForm(EMPTY_STAFF_FORM);
    setIsCreateOpen(false);
    showToast("success", "Đã thêm nhân viên vào danh sách mẫu.");
  };

  const handleToggleStatus = () => {
    if (!staffToToggle) return;

    const nextStatus: StaffStatus =
      staffToToggle.status === "active" ? "inactive" : "active";
    setStaff((currentStaff) =>
      currentStaff.map((member) =>
        member.id === staffToToggle.id
          ? { ...member, status: nextStatus }
          : member,
      ),
    );
    showToast(
      "success",
      nextStatus === "active"
        ? "Đã kích hoạt tài khoản trong danh sách mẫu."
        : "Đã vô hiệu hóa tài khoản trong danh sách mẫu.",
    );
    setStaffToToggle(null);
  };

  const handleEditStaff = (member: StaffMember) => {
    setStaffToEdit(member);
    setForm({
      employeeCode: member.employeeCode,
      fullName: member.fullName,
      email: member.email,
      password: "",
      phone: member.phone,
      gender: member.gender,
      dateOfBirth: member.dateOfBirth,
      position: member.position,
      hireDate: member.hireDate,
    });
    setIsCreateOpen(true);
  };

  const handleRefreshStaff = () => {
    setStaff(INITIAL_STAFF);
    setSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const handleCloseStaffForm = () => {
    setIsCreateOpen(false);
    setStaffToEdit(null);
    setForm(EMPTY_STAFF_FORM);
  };

  return {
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
    orderBy,
    orderDirection,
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
  };
}
