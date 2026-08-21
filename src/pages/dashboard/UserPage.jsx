import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";
import UserHeader from "../../components/dashboard/users/UserHeader";
import UserFilters from "../../components/dashboard/users/UserFilters";
import UserTable from "../../components/dashboard/users/UserTable";

const UsersPage = () => {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");

  const { data: users, isLoading, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: () =>
      api.get("/users", { params: { limit: 20 } }).then((res) => res.data),
    refetchOnWindowFocus: false,
  });

  function handleReset() {
    setRole("All");
    setSearch("");
  }

  const filteredUsers = (users || []).filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = role === "All" || user.role === role;

    return matchesSearch && matchesRole;
  });

  return (
    <>
      <UserHeader />
      <UserFilters
        search={search}
        setSearch={setSearch}
        role={role}
        setRole={setRole}
        onReset={handleReset}
      />

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-20 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : isError ? (
        <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-700">Foydalanuvchilarni yuklab bo'lmadi</p>
          <p className="mt-1 text-sm text-red-500">{error.message}</p>
        </div>
      ) : (
        <UserTable users={filteredUsers} />
      )}
    </>
  );
};

export default UsersPage;