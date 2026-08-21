import { Plus, Tag, DollarSign, FileText, Image, List, X } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Modal from "../../components/Model";
import { useCreateProduct } from "../../hook/UsePraductMutations";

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

function ProductHeader() {
    const [open, setOpen] = useState(false);
    const createProduct = useCreateProduct();

    const {
        register, //inputlarni forma bilan bog'laydi.
        handleSubmit, //yuborishda validatsiya qiladi va onSubmitni chaqiradi.
        reset, //formani tozalaydi.
        control,
        formState: { errors }, //validatsiya xatolarini saqlaydi.
    } = useForm({
        resolver: zodResolver(productSchema), //Zod orqali ma'lumotlarni tekshiradi.
        mode: "onBlur",
    });

    const imagePreview = useWatch({ control, name: "image" });

    const onSubmit = (data) => {
        createProduct.mutate(
            {
                title: data.title,
                price: Number(data.price),
                description: data.description,
                categoryId: Number(data.categoryId),
                images: [data.image],
            },
            {
                onSuccess: () => {
                    reset();
                    setOpen(false);
                },
                onError: (error) => {
                    console.log(error.message);
                },
            }
        );
    };

    return (
        <>
            <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-7 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
                        Product management
                    </p>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Mahsulotlar</h1>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                        Barcha mahsulotlarni shu yerdan boshqaring.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white shadow-lg shadow-slate-900/10 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                    <Plus size={20} />
                    Mahsulot qo'shish
                </button>
            </div>
            <Modal IsOpen={open} onClose={() => setOpen(false)} title="Yangi mahsulot">

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid gap-5 md:grid-cols-2"
                >
                    <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-800 md:col-span-2">
                        Mahsulot ma'lumotlarini kiriting. Rasm URL manzili backendga `images` ro'yxati sifatida yuboriladi.
                    </div>

                    <label className="space-y-2 md:col-span-2">
                        <span className="text-sm font-semibold text-slate-700">
                            Mahsulot nomi
                        </span>
                        <div className="relative">
                            <Tag
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                placeholder="Masalan: Nike krossovka"
                                {...register("title")}
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                        {errors.title && (
                            <p className="text-sm text-red-500">{errors.title.message}</p>
                        )}
                    </label>

                    <label className="space-y-2">
                        <span className="text-sm font-semibold text-slate-700">
                            Narx ($)
                        </span>
                        <div className="relative">
                            <DollarSign
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                placeholder="99"
                                {...register("price")}
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                        {errors.price && (
                            <p className="text-sm text-red-500">{errors.price.message}</p>
                        )}
                    </label>

                    <label className="space-y-2">
                        <span className="text-sm font-semibold text-slate-700">
                            Kategoriya ID
                        </span>
                        <div className="relative">
                            <List
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                placeholder="1"
                                {...register("categoryId")}
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                        {errors.categoryId && (
                            <p className="text-sm text-red-500">
                                {errors.categoryId.message}
                            </p>
                        )}
                    </label>

                    <label className="space-y-2 md:col-span-2">
                        <span className="text-sm font-semibold text-slate-700">
                            Tavsif
                        </span>
                        <div className="relative">
                            <FileText
                                size={19}
                                className="absolute left-4 top-4 text-slate-400"
                            />
                            <textarea
                                rows={3}
                                placeholder="Mahsulot haqida qisqacha ma'lumot"
                                {...register("description")}
                                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 pt-3 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                        {errors.description && (
                            <p className="text-sm text-red-500">
                                {errors.description.message}
                            </p>
                        )}
                    </label>

                    <label className="space-y-2 md:col-span-2">
                        <span className="text-sm font-semibold text-slate-700">
                            Rasm URL
                        </span>
                        <div className="relative">
                            <Image
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                type="text"
                                placeholder="https://example.com/image.jpg"
                                {...register("image")}
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                            />
                        </div>
                        {errors.image && (
                            <p className="text-sm text-red-500">{errors.image.message}</p>
                        )}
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
                            onClick={() => setOpen(false)}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                            <X size={18} />
                            Bekor qilish
                        </button>
                        <button
                            type="submit"
                            disabled={createProduct.isPending}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 font-semibold text-white transition duration-200 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Plus size={19} />
                            {createProduct.isPending ? "Qo'shilmoqda..." : "Mahsulot qo'shish"}
                        </button>
                    </div>

                    {createProduct.isError && (
                        <p className="text-sm text-red-500 md:col-span-2">
                            Xato: {createProduct.error.message}
                        </p>
                    )}
                </form>
            </Modal>
        </>
    );
}

export default ProductHeader;