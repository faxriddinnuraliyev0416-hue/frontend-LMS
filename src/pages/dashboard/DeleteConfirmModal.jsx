import { Trash2 } from "lucide-react";
import Modal from "../../components/Model";
import { useDeleteProduct } from "../../hook/UsePraductMutations";

// product: o'chirilishi kerak bo'lgan mahsulot obyekti (yoki null — modal yopiq bo'lsa)
function DeleteConfirmModal({ product, onClose }) {
    const deleteProduct = useDeleteProduct();

    const handleDelete = () => {
        deleteProduct.mutate(product.id, {
            onSuccess: () => {
                onClose();
            },
        });
    };

    return (
        <Modal IsOpen={!!product} onClose={onClose} title="Mahsulotni o'chirish">
            <div className="space-y-6">
                <p className="text-slate-700">
                    <span className="font-semibold">{product?.title}</span> nomli
                    mahsulotni o'chirishga aminmisiz? Bu amalni ortga qaytarib
                    bo'lmaydi.
                </p>

                {deleteProduct.isError && (
                    <p className="text-sm text-red-500">
                        Xato: {deleteProduct.error.message}
                    </p>
                )}

                <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-11 items-center justify-center rounded-xl px-5 font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                        Bekor qilish
                    </button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={deleteProduct.isPending}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Trash2 size={18} />
                        {deleteProduct.isPending ? "O'chirilmoqda..." : "Ha, o'chirish"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}

export default DeleteConfirmModal;