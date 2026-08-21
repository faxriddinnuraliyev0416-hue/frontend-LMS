import {
  Plus,
  Image,
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "../../Model";
import { useCreateUser } from "../../../hook/UseUserMutations";

const userSchema = z.object({
  name: z.string().min(1, "Ism kiritilishi shart").min(3, "Kamida 3 ta harf bo'lishi kerak"),
  email: z.string().min(1, "Email kiritilishi shart").email("Email formati noto'g'ri"),
  password: z.string().min(1, "Parol kiritilishi shart").min(6, "Kamida 6 ta belgi bo'lishi kerak"),
  role: z.string().min(1, "Rol tanlanishi shart"),
  avatar: z
    .string()
    .min(1, "Avatar URL kiritilishi shart")
    .regex(/^(https?:\/\/).+/, "URL http:// yoki https:// bilan boshlanishi kerak"),
});

function UserHeader() {
  const [open, setOpen] = useState(false);
  const createUser = useCreateUser();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: "onBlur",
    defaultValues: { role: "customer" },
  });

  const avatarPreview = useWatch({ control, name: "avatar" });

  const onSubmit = (data) => {
    createUser.mutate(data, {
      onSuccess: () => {
        reset({ role: "customer" });
        setOpen(false);
      },
    });
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Users Management</h1>
          <p className="mt-2 text-slate-500">
            Manage all academy users from one place.
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition-colors duration-150 hover:bg-blue-700"
        >
          <Plus size={20} />
          Create User
        </button>
      </div>

      <Modal IsOpen={open} onClose={() => setOpen(false)} title="Create User">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 p-6 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Full name</span>
            <div className="relative">
              <User size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Ism-familiya"
                {...register("name")}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <div className="relative">
              <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                placeholder="jasur@mail.com"
                {...register("email")}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Password</span>
            <div className="relative">
              <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                placeholder="Parol"
                {...register("password")}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Role</span>
            <div className="relative">
              <ShieldCheck size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                {...register("role")}
                className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              >
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Avatar URL</span>
            <div className="relative">
              <Image size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="https://example.com/avatar.jpg"
                {...register("avatar")}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
            {errors.avatar && <p className="text-sm text-red-500">{errors.avatar.message}</p>}
            {avatarPreview && !errors.avatar && (
              <div className="mt-2 flex items-center gap-3">
                <img
                  src={avatarPreview}
                  alt="Avatar preview"
                  className="h-12 w-12 rounded-full border border-slate-200 object-cover"
                  onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                />
                <span className="text-xs font-medium text-slate-400">Avatar preview</span>
              </div>
            )}
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-end md:col-span-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={createUser.isPending}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 font-semibold text-white transition-colors duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <UserPlus size={19} />
              {createUser.isPending ? "Qo'shilmoqda..." : "Create User"}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}

export default UserHeader;