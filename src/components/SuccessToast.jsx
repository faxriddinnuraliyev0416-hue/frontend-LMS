import { Check, X, TriangleAlert } from "lucide-react";
import toast from "react-hot-toast";

// Umumiy custom toast: muvaffaqiyat (yashil) va xato (qizil) uchun bitta komponent.
// Ikkalasi ham skrinshotdagi ko'rinishga mos: ikonka + matn + yopish tugmasi + pastda progress-bar.
function CustomToast({ t, message, variant, duration }) {
    const isSuccess = variant === "success";

    return (
        <div
            style={{
                opacity: t.visible ? 1 : 0,
                transition: "opacity 150ms ease",
            }}
            className="relative w-[360px] overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5"
        >
            <div className="flex items-center gap-3 px-4 py-3">
                <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        isSuccess ? "bg-green-500" : "bg-red-500"
                    }`}
                >
                    {isSuccess ? (
                        <Check size={15} strokeWidth={3} className="text-white" />
                    ) : (
                        <TriangleAlert size={14} strokeWidth={3} className="text-white" />
                    )}
                </span>

                <p className="flex-1 text-sm font-medium text-slate-800">{message}</p>

                <button
                    onClick={() => toast.dismiss(t.id)}
                    className="text-slate-400 transition-colors hover:text-slate-600"
                >
                    <X size={16} />
                </button>
            </div>

            <div
                className={`absolute bottom-0 left-0 h-1 ${isSuccess ? "bg-green-500" : "bg-red-500"}`}
                style={{
                    width: "100%",
                    animation: `toast-progress ${duration}ms linear forwards`,
                }}
            />

            <style>{`
                @keyframes toast-progress {
                    from { width: 100%; }
                    to { width: 0%; }
                }
            `}</style>
        </div>
    );
}

export function showSuccessToast(message = "Product was successfully created!", duration = 3000) {
    toast.custom((t) => <CustomToast t={t} message={message} variant="success" duration={duration} />, { duration });
}

export function showErrorToast(message = "Xatolik yuz berdi", duration = 3500) {
    toast.custom((t) => <CustomToast t={t} message={message} variant="error" duration={duration} />, { duration });
}