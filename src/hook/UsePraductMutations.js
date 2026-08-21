import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { showSuccessToast, showErrorToast } from '../components/SuccessToast';

// ---------- MAHSULOT QO'SHISH ----------
export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newProduct) =>
            api.post('/products', newProduct).then((res) => res.data),

        onSuccess: (createdProduct) => {
            queryClient.setQueryData(["praducts"], (old) => {
                if (!old) return [createdProduct];
                return [createdProduct, ...old];
            });
            showSuccessToast("Mahsulot muvaffaqiyatli qo'shildi!");
        },

        onError: (error) => {
            const rawMessage = error.response?.data?.message || "";
            const isSlugConflict =
                typeof rawMessage === "string" && rawMessage.includes("slug");

            showErrorToast(
                isSlugConflict
                    ? "Bu nomdagi mahsulot allaqachon mavjud. Boshqacha nom kiriting."
                    : rawMessage || "Mahsulot qo'shishda xatolik yuz berdi"
            );
        },
    });
};

// ---------- MAHSULOTNI TAHRIRLASH (PUT) ----------
export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // variables: { id, data }
        mutationFn: ({ id, data }) =>
            api.put(`/products/${id}`, data).then((res) => res.data),

        onSuccess: (updatedProduct) => {
            queryClient.setQueryData(["praducts"], (old) => {
                if (!old) return old;
                return old.map((p) =>
                    p.id === updatedProduct.id ? updatedProduct : p
                );
            });
            showSuccessToast("Mahsulot muvaffaqiyatli yangilandi!");
        },

        onError: (error) => {
            showErrorToast(
                error.response?.data?.message ||
                "Mahsulotni yangilashda xatolik yuz berdi"
            );
        },
    });
};

// ---------- MAHSULOTNI O'CHIRISH (DELETE) ----------
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // variables: mahsulot id'si (son)
        mutationFn: (id) =>
            api.delete(`/products/${id}`).then((res) => res.data),

        onSuccess: (_data, deletedId) => {
            queryClient.setQueryData(["praducts"], (old) => {
                if (!old) return old;
                return old.filter((p) => p.id !== deletedId);
            });
            showSuccessToast("Mahsulot muvaffaqiyatli o'chirildi!");
        },

        onError: (error) => {
            showErrorToast(
                error.response?.data?.message ||
                "Mahsulotni o'chirishda xatolik yuz berdi"
            );
        },
    });
};