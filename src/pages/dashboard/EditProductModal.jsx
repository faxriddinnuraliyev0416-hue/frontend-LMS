import { Save, Tag, DollarSign, FileText, Image, List, X } from "lucide-react";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "../../components/Model";
import { useUpdateProduct } from "../../hook/UsePraductMutations";

const productSchema = z.object({
    title: z
        .string()
        .min(1, "Mahsulot nomi kiritilishi shart")
        .min(3, "Kamida 3 ta harf bo'lishi kerak"),

    price: z
        .string()
        .min(1, "Narx kiritilishi shart")
        .regex(/^[0-9]+(\.[0-9]{1,2})?$/, "Faqat son kiriting")
        .refine((val) => Number(val) > 0, "Narx 0 dan katta bo'lishi kerak"),

    categoryId: z
        .string()
        .min(1, "Kategoriya ID kiritilishi shart")
        .regex(/^[0-9]+$/, "Faqat butun son bo'lishi kerak"),

    description: z
        .string()
        .min(1, "Tavsif kiritilishi shart")
        .min(10, "Kamida 10 ta belgi bo'lishi kerak"),

    image: z
        .string()
        .min(1, "Rasm URL kiritilishi shart")
        .regex(/^(https?:\/\/).+/, "URL http:// yoki https:// bilan boshlanishi kerak"),
});

// product: hozir tahrirlanayotgan mahsulot obyekti (yoki null — modal yopiq bo'lsa)
function EditProductModal({ product, onClose }) {
    const updateProduct = useUpdateProduct();

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(productSchema),
        mode: "onBlur",
    });

    const imagePreview = useWatch({ control, name: "image" });

    // Boshqa mahsulot tanlanganda formani o'sha mahsulotning joriy ma'lumotlari bilan to'ldiramiz
    useEffect(() => {
        if (product) {
            reset({
                title: product.title ?? "",
                price: String(product.price ?? ""),
                categoryId: String(product.category?.id ?? product.categoryId ?? ""),
                description: product.description ?? "",
                image: Array.isArray(product.images) ? (product.images[0] ?? "") : (product.images ?? ""),
            });
        }
    }, [product, reset]);

    const onSubmit = (data) => {
        updateProduct.mutate(
            {
                id: product.id,
                data: {
                    title: data.title,
                    price: Number(data.price),
                    description: data.description,
                    categoryId: Number(data.categoryId),
                    images: [data.image],
                },
            },
            {
                onSuccess: () => {
                    onClose();
                },
                onError: (error) => {
                    console.log(error.message);
                },
            }
        );
    };

    return (
        <Modal IsOpen={!!product} onClose={onClose} title="Mahsulotni tahrirlash">
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 md:col-span-2">
                    <span className="text-sm font-semibold text-slate-700">Mahsulot nomi</span>
                    <div className="relative">
                        <Tag size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Masalan: Nike krossovka"
                            {...register("title")}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
                </label>

                <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-700">Narx ($)</span>
                    <div className="relative">
                        <DollarSign size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="99"
                            {...register("price")}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    {errors.price && <p className="text-sm text-red-500">{errors.price.message}</p>}
                </label>

                <label className="space-y-2">
                    <span className="text-sm font-semibold text-slate-700">Kategoriya ID</span>
                    <div className="relative">
                        <List size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="1"
                            {...register("categoryId")}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    {errors.categoryId && <p className="text-sm text-red-500">{errors.categoryId.message}</p>}
                </label>

                <label className="space-y-2 md:col-span-2">
                    <span className="text-sm font-semibold text-slate-700">Tavsif</span>
                    <div className="relative">
                        <FileText size={19} className="absolute left-4 top-4 text-slate-400" />
                        <textarea
                            rows={3}
                            placeholder="Mahsulot haqida qisqacha ma'lumot"
                            {...register("description")}
                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 pt-3 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
                </label>

                <label className="space-y-2 md:col-span-2">
                    <span className="text-sm font-semibold text-slate-700">Rasm URL</span>
                    <div className="relative">
                        <Image size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="https://example.com/image.jpg"
                            {...register("image")}
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    {errors.image && <p className="text-sm text-red-500">{errors.image.message}</p>}
                    {imagePreview && !errors.image && (
                        <div className="relative mt-3 h-28 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                            <img
                                src={imagePreview}
                                alt="Product preview"
                                className="h-full w-full object-cover"
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                }}
                            />
                            <span className="absolute bottom-2 left-2 rounded-md bg-slate-950/70 px-2 py-1 text-xs font-semibold text-white">
                                Image preview
                            </span>
                        </div>
                    )}
                </label>

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-end md:col-span-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                        <X size={18} />
                        Bekor qilish
                    </button>
                    <button
                        type="submit"
                        disabled={updateProduct.isPending}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 font-semibold text-white transition duration-200 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Save size={19} />
                        {updateProduct.isPending ? "Saqlanmoqda..." : "O'zgarishlarni saqlash"}
                    </button>
                </div>

                {updateProduct.isError && (
                    <p className="text-sm text-red-500 md:col-span-2">
                        Xato: {updateProduct.error.message}
                    </p>
                )}
            </form>
        </Modal>
    );
}

export default EditProductModal;