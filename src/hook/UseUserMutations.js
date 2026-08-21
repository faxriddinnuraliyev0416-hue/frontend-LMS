import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { showSuccessToast, showErrorToast } from '../components/SuccessToast';

// ---------- FOYDALANUVCHI QO'SHISH ----------
export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newUser) =>
            api.post('/users', newUser).then((res) => res.data),

        onSuccess: (createdUser) => {
            queryClient.setQueryData(["users"], (old) => {
                if (!old) return [createdUser];
                return [createdUser, ...old];
            });
            showSuccessToast("Foydalanuvchi muvaffaqiyatli qo'shildi!");
        },

        onError: (error) => {
            showErrorToast(
                error.response?.data?.message ||
                "Foydalanuvchi qo'shishda xatolik yuz berdi"
            );
        },
    });
};

// ---------- FOYDALANUVCHINI TAHRIRLASH (PUT) ----------
export const useUpdateUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // variables: { id, data }
        mutationFn: ({ id, data }) =>
            api.put(`/users/${id}`, data).then((res) => res.data),

        onSuccess: (updatedUser) => {
            queryClient.setQueryData(["users"], (old) => {
                if (!old) return old;
                return old.map((u) => (u.id === updatedUser.id ? updatedUser : u));
            });
            showSuccessToast("Foydalanuvchi muvaffaqiyatli yangilandi!");
        },

        onError: (error) => {
            showErrorToast(
                error.response?.data?.message ||
                "Foydalanuvchini yangilashda xatolik yuz berdi"
            );
        },
    });
};

// ---------- FOYDALANUVCHINI O'CHIRISH (DELETE) ----------
export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // variables: foydalanuvchi id'si (son)
        mutationFn: (id) =>
            api.delete(`/users/${id}`).then((res) => res.data),

        onSuccess: (_data, deletedId) => {
            queryClient.setQueryData(["users"], (old) => {
                if (!old) return old;
                return old.filter((u) => u.id !== deletedId);
            });
            showSuccessToast("Foydalanuvchi muvaffaqiyatli o'chirildi!");
        },

        onError: (error) => {
            const status = error.response?.status;
            showErrorToast(
                status === 400
                    ? "Bu foydalanuvchi topilmadi (allaqachon o'chirilgan bo'lishi mumkin)"
                    : error.response?.data?.message || "Foydalanuvchini o'chirishda xatolik yuz berdi"
            );
        },
    });
};