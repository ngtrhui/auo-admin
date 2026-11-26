"use client";

import type { Dispatch, FormEvent, SetStateAction } from "react";

import { Button } from "@/components/ui/Button";
import { DatePickerField } from "@/components/ui/DatePickerField";
import { Input } from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Select } from "@/components/ui/Select";
import type { StaffForm } from "./staff.types";

type StaffModalProps = {
  open: boolean;
  isEditing: boolean;
  form: StaffForm;
  setForm: Dispatch<SetStateAction<StaffForm>>;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function StaffModal({
  open,
  isEditing,
  form,
  setForm,
  onClose,
  onSubmit,
}: StaffModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Chỉnh sửa nhân viên" : "Thêm nhân viên"}
      className="w-full"
      contentClassName="max-h-[80vh] overflow-y-auto"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" form="staff-form">
            Lưu
          </Button>
        </>
      }
    >
      <form
        id="staff-form"
        onSubmit={onSubmit}
        className="space-y-4 px-5 py-5 sm:px-7"
      >
        <Input
          required
          label="Họ và tên"
          value={form.fullName}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              fullName: event.target.value,
            }))
          }
          placeholder="Nguyễn Minh Anh"
          variant="standard"
        />

        {/* <Input
            label="Email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            placeholder="abc@gmail.com"
            variant="standard"
          /> */}

        <Input
          label="Số điện thoại"
          required
          value={form.phone}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              phone: event.target.value,
            }))
          }
          placeholder="090 123 4567"
          variant="standard"
        />

        <PasswordInput
          label="Mật khẩu"
          required={!isEditing}
          minLength={8}
          autoComplete="new-password"
          value={form.password}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              password: event.target.value,
            }))
          }
          placeholder="Tối thiểu 8 ký tự"
          variant="standard"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Giới tính"
            options={[
              { value: "Nam", label: "Nam" },
              { value: "Nữ", label: "Nữ" },
            ]}
            placeholder="Chọn giới tính"
            value={form.gender}
            onChange={(gender) =>
              setForm((current) => ({
                ...current,
                gender,
              }))
            }
            className="h-10"
            popoverZIndex={110}
          />

          <DatePickerField
            label="Ngày sinh"
            placeholder="Chọn ngày sinh"
            value={form.dateOfBirth}
            onChange={(dateOfBirth) =>
              setForm((current) => ({
                ...current,
                dateOfBirth,
              }))
            }
            className="h-10 "
          />
        </div>

        <DatePickerField
          label="Ngày vào làm"
          placeholder="Chọn ngày vào làm"
          value={form.hireDate}
          onChange={(hireDate) =>
            setForm((current) => ({
              ...current,
              hireDate,
            }))
          }
        />
      </form>
    </Modal>
  );
}
