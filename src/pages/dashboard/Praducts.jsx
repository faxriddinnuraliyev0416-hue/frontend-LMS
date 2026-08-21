import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowUpRight, ImageOff, Package, Tag, Pencil, Trash2 } from 'lucide-react';
import { api } from '../../api/api';
import ProductHeader from './PraductHeader';
import EditProductModal from './EditProductModal';
import DeleteConfirmModal from './DeleteConfirmModal';

const fallbackImage = 'https://placehold.co/800x600/f1f5f9/64748b?text=No+image';

function ProductCard({ product, onEdit, onDelete }) {
  const imageUrl = Array.isArray(product.images) ? product.images[0] : product.images;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={imageUrl || fallbackImage}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-70" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-slate-700 backdrop-blur">
          <Tag size={13} /> Product
        </span>

        <button
          type="button"
          aria-label={`Open ${product.title}`}
          className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white text-slate-900 opacity-0 shadow-lg transition duration-300 group-hover:opacity-100"
        >
          <ArrowUpRight size={19} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2 className="line-clamp-2 text-lg font-bold leading-tight text-slate-900">
            {product.title}
          </h2>
          <span className="shrink-0 text-lg font-black text-emerald-600">
            ${Number(product.price).toFixed(2)}
          </span>
        </div>
        <p className="mb-5 line-clamp-3 text-sm leading-6 text-slate-500">
          {product.description || 'No description available for this product.'}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            Category {product.category?.id || product.categoryId || 'N/A'}
          </span>

          {/* Buy now o'rniga: Edit / Delete tugmalari — doimiy ko'rinadi */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(product)}
              aria-label={`Edit ${product.title}`}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(product)}
              aria-label={`Delete ${product.title}`}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}


const Praducts = () => {
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);

  const { data: praducts, isLoading, error, isError } = useQuery({
    queryKey: ["praducts"],
    queryFn: () =>
      api
        .get("/products", { params: { limit: 20, offset: 0 } })
        .then((res) => res.data),
    refetchOnWindowFocus: false,
  });


  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-[430px] animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
        <ImageOff className="mb-3 text-red-400" size={30} />
        <p className="font-semibold text-red-700">Unable to load products</p>
        <p className="mt-1 text-sm text-red-500">{error.message}</p>
      </div>
    );
  }


  return (
    <>
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#f8f7f3] p-5 sm:p-8">
        <ProductHeader />

        <div className="mb-6 mt-8 flex items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">
              <Package size={15} /> Catalog
            </div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">Featured products</h2>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500">
            {praducts.length} items
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {praducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={setEditingProduct}
              onDelete={setDeletingProduct}
            />
          ))}
        </div>

      </div>

      {/* Modallar — faqat editingProduct / deletingProduct tanlanganda ochiladi */}
      <EditProductModal product={editingProduct} onClose={() => setEditingProduct(null)} />
      <DeleteConfirmModal product={deletingProduct} onClose={() => setDeletingProduct(null)} />

    </>
  )
}

export default Praducts