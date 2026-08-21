import { useEffect, useState } from "react";
import {
  Pencil,
  Trash2,
  User,
  Mail,
  ShieldCheck,
  Image,
  Save,
  LockKeyhole,
  X,
} from "lucide-react";
import Modal from "../../Model";
import { useUpdateUser, useDeleteUser } from "../../../hook/UseUserMutations";

const roleStyles = {
  admin: "bg-blue-100 text-blue-700",
  customer: "bg-orange-100 text-orange-700",
};

function formatDate(isoString) {
  if (!isoString) return "—";
  try {
    return new Date(isoString).toLocaleDateString("uz-UZ", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
}

function UserRow({ user }) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState(user.password || "");
  const [role, setRole] = useState(user.role);
  const [avatar, setAvatar] = useState(user.avatar);

  // Modal ochilganda formani joriy ma'lumotlar bilan yangilaymiz
  useEffect(() => {
    if (editOpen) {
      setName(user.name);
      setEmail(user.email);
      setPassword(user.password || "");
      setRole(user.role);
      setAvatar(user.avatar);
    }
  }, [editOpen, user]);

  function handleDelete() {
    deleteUser.mutate(user.id, {
      onSuccess: () => setDeleteOpen(false),
    });
  }

  function handleEditSubmit(e) {
    e.preventDefault();
    updateUser.mutate(
      { id: user.id, data: { name, email, password, role, avatar } },
      { onSuccess: () => setEditOpen(false) }
    );
  }

  return (
    <>
      <tr className="border-b border-slate-100 transition hover:bg-slate-50">
        <td className="px-6 py-5">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-12 w-12 flex-shrink-0 rounded-full object-cover ring-2 ring-white"
              onError={(e) => {
                e.target.src = "https://i.pravatar.cc/100";
              }}
            />
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-slate-800">{user.name}</h3>
              <p className="mt-0.5 truncate text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
        </td>

        <td className="px-6 py-5">
          <span
            className={`inline-block rounded-full px-3 py-1.5 text-xs font-medium capitalize whitespace-nowrap ${
              roleStyles[user.role] || "bg-slate-100 text-slate-600"
            }`}
          >
            {user.role}
          </span>
        </td>

        <td className="px-6 py-5 text-sm whitespace-nowrap text-slate-600">
          {formatDate(user.creationAt)}
        </td>

        <td className="px-6 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setEditOpen(true)}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() => setDeleteOpen(true)}
              className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </td>
      </tr>

      <Modal IsOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit User">
        <form onSubmit={handleEditSubmit} className="grid gap-5 p-6 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Full name</span>
            <div className="relative">
              <User size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <div className="relative">
              <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Password</span>
            <div className="relative">
              <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Role</span>
            <div className="relative">
              <ShieldCheck size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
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
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
            {avatar && (
              <img
                src={avatar}
                alt="preview"
                className="mt-2 h-12 w-12 rounded-full border border-slate-200 object-cover"
                onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
              />
            )}
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-end md:col-span-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={updateUser.isPending}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 font-semibold text-white transition-colors duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={19} />
              {updateUser.isPending ? "Saqlanmoqda..." : "Save changes"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal IsOpen={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete User">
        <div className="p-6">
          <p className="font-semibold text-slate-800">
            {user.name}ni o'chirishga aminmisiz?
          </p>

          <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              onClick={() => setDeleteOpen(false)}
              className="rounded-xl border border-slate-200 px-5 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Bekor qilish
            </button>
            <button
              onClick={handleDelete}
              disabled={deleteUser.isPending}
              className="rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deleteUser.isPending ? "O'chirilmoqda..." : "Ha, o'chirish"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default UserRow;