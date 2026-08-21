import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api'; // yo'lni o'z loyihangizga moslang
import toast from "react-hot-toast";

export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newProduct) =>
            api.post('/products', newProduct).then((res) => res.data),

        onSuccess: (createdProduct) => {
            // Backendga yangidan so'rov yubormasdan, ro'yxat cache'iga
            // darhol qo'shib qo'yamiz -> UI zudlik bilan yangilanadi.
            // Sahifa refresh qilinganda bu cache tozalanadi va useQuery
            // qaytadan backend'dan asl ro'yxatni oladi (aynan xohlangan holat).
            queryClient.setQueryData(["praducts"], (old) => {
                if (!old) return [createdProduct];
                return [createdProduct, ...old];
            });
            toast.custom("Mahsulot muvaffaqiyatli qo'shildi!");
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Mahsulot qo'shishda xatolik yuz berdi"
            );
        },
    });
};