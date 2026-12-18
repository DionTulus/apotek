import StoreLayout from '@/layouts/store-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle,
    Heart,
    Minus,
    Plus,
    ShieldAlert,
    ShieldCheck,
    ShoppingCart,
    Truck,
} from 'lucide-react';
import ProductImage from '@/components/product-image';
import React, { useState } from 'react';

interface ProductDetailProps {
    product: {
        id: number;
        name: string;
        slug: string;
        sku: string;
        description: string;
        composition: string;
        dosage: string;
        manufacturer: string;
        drug_class: string;
        requires_prescription: boolean;
        unit: string;
        price: number;
        stock: number;
        weight_gram: number;
        image?: string | null;
        category?: { id: number; name: string; slug: string };
    };
    relatedProducts: {
        id: number;
        name: string;
        slug: string;
        price: number;
        unit: string;
        requires_prescription: boolean;
        image?: string | null;
        category?: { name: string };
    }[];
    isWishlisted: boolean;
}

export default function ProductDetail({
    product,
    relatedProducts = [],
    isWishlisted = false,
}: ProductDetailProps) {
    const { auth } = usePage<{ auth?: { user?: unknown } }>().props;
    const user = auth?.user;

    const [qty, setQty] = useState(1);

    const formatRp = (num: number) => `Rp ${num.toLocaleString('id-ID')}`;

    const handleWishlistToggle = () => {
        if (!user) {
            router.get('/login');
            return;
        }
        router.post(`/wishlist/${product.id}`, {}, { preserveScroll: true });
    };

    const handleAddToCart = () => {
        if (!user) {
            router.get('/login');
            return;
        }
        router.post(
            `/keranjang/add/${product.id}`,
            { qty },
            { preserveScroll: true },
        );
    };

    return (
        <StoreLayout>
            <Head title={`${product.name} - Detail Produk`} />

            {/* Breadcrumbs */}
            <div className="border-b border-slate-200 bg-slate-100 py-3">
                <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
                    <Link href="/" className="hover:text-slate-900">
                        Beranda
                    </Link>
                    <span>/</span>
                    <Link href="/produk" className="hover:text-slate-900">
                        Katalog
                    </Link>
                    {product.category && (
                        <>
                            <span>/</span>
                            <Link
                                href={`/produk?category=${product.category.slug}`}
                                className="hover:text-slate-900"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    )}
                    <span>/</span>
                    <span className="max-w-xs truncate font-bold text-slate-900">
                        {product.name}
                    </span>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-10">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        {/* Image Column */}
                        <div className="space-y-4 lg:col-span-5">
                            <div className="relative flex h-80 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:h-96">
                                {product.requires_prescription && (
                                    <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full border border-rose-200 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">
                                        <ShieldAlert className="h-4 w-4" />{' '}
                                        Wajib Resep Dokter
                                    </span>
                                )}
                                <ProductImage
                                    src={product.image}
                                    alt={product.name}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>

                            {/* Trust badges */}
                            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                                <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-emerald-900">
                                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#065f46]" />
                                    <span>100% Original BPOM</span>
                                </div>
                                <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-emerald-900">
                                    <Truck className="h-5 w-5 shrink-0 text-emerald-600" />
                                    <span>Pengiriman Cepat</span>
                                </div>
                            </div>
                        </div>

                        {/* Details Column */}
                        <div className="space-y-6 lg:col-span-7">
                            <div>
                                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
                                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700 uppercase">
                                        {product.category?.name || 'Obat'}
                                    </span>
                                    <span>SKU: {product.sku}</span>
                                </div>
                                <h1 className="text-2xl leading-tight font-black text-slate-900 sm:text-3xl">
                                    {product.name}
                                </h1>
                                <p className="mt-1 text-xs text-slate-500">
                                    Produsen:{' '}
                                    <strong className="text-slate-800">
                                        {product.manufacturer || '-'}
                                    </strong>
                                </p>
                            </div>

                            {/* Prescription Warning Box */}
                            {product.requires_prescription && (
                                <div className="space-y-1 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
                                    <div className="flex items-center gap-2 font-extrabold text-rose-700">
                                        <AlertTriangle className="h-4 w-4" />{' '}
                                        Obat Keras (Resep Dokter Wajib)
                                    </div>
                                    <p className="leading-relaxed text-rose-800">
                                        Produk ini termasuk kategori obat keras.
                                        Pembelian memerlukan pengunggahan resep
                                        resmi dokter saat checkout yang akan
                                        diverifikasi oleh Apoteker kami.
                                    </p>
                                </div>
                            )}

                            {/* Price & Stock */}
                            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <div>
                                    <span className="block text-xs text-slate-400">
                                        Harga Per {product.unit}
                                    </span>
                                    <span className="text-3xl font-black text-slate-900">
                                        {formatRp(product.price)}
                                    </span>
                                </div>

                                <div className="text-right">
                                    <span className="mb-1 block text-xs text-slate-400">
                                        Status Ketersediaan
                                    </span>
                                    {product.stock > 0 ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                                            <CheckCircle className="h-3.5 w-3.5" />{' '}
                                            Stok Tersedia ({product.stock})
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
                                            Stok Habis
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Quantity & Actions */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-bold text-slate-700">
                                        Jumlah:
                                    </span>
                                    <div className="flex items-center rounded-xl border border-slate-300 bg-white">
                                        <button
                                            onClick={() =>
                                                setQty(Math.max(1, qty - 1))
                                            }
                                            disabled={qty <= 1}
                                            className="p-2 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="px-4 text-sm font-bold text-slate-900">
                                            {qty}
                                        </span>
                                        <button
                                            onClick={() =>
                                                setQty(
                                                    Math.min(
                                                        product.stock,
                                                        qty + 1,
                                                    ),
                                                )
                                            }
                                            disabled={qty >= product.stock}
                                            className="p-2 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <span className="text-xs text-slate-400">
                                        Total:{' '}
                                        <strong>
                                            {formatRp(product.price * qty)}
                                        </strong>
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={product.stock <= 0}
                                        className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition ${
                                            product.stock > 0
                                                ? 'bg-[#065f46] shadow-[#065f46]/30 hover:bg-emerald-700'
                                                : 'cursor-not-allowed bg-slate-300 shadow-none'
                                        }`}
                                    >
                                        <ShoppingCart className="h-5 w-5" />
                                        Tambah ke Keranjang
                                    </button>

                                    <button
                                        onClick={handleWishlistToggle}
                                        className={`flex items-center justify-center rounded-2xl border p-3.5 transition ${
                                            isWishlisted
                                                ? 'border-rose-200 bg-rose-50 text-rose-600'
                                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                        }`}
                                        title={
                                            isWishlisted
                                                ? 'Hapus dari Wishlist'
                                                : 'Tambah ke Wishlist'
                                        }
                                    >
                                        <Heart
                                            className={`h-5 w-5 ${isWishlisted ? 'fill-rose-600' : ''}`}
                                        />
                                    </button>
                                </div>
                            </div>

                            {/* Tabbed Specs */}
                            <div className="space-y-4 border-t border-slate-200 pt-6">
                                <div>
                                    <h3 className="mb-1 text-sm font-extrabold text-slate-900">
                                        Deskripsi Produk
                                    </h3>
                                    <p className="text-xs leading-relaxed whitespace-pre-line text-slate-600">
                                        {product.description ||
                                            'Tidak ada deskripsi tambahan.'}
                                    </p>
                                </div>

                                {product.composition && (
                                    <div>
                                        <h3 className="mb-1 text-sm font-extrabold text-slate-900">
                                            Komposisi
                                        </h3>
                                        <p className="text-xs leading-relaxed text-slate-600">
                                            {product.composition}
                                        </p>
                                    </div>
                                )}

                                {product.dosage && (
                                    <div>
                                        <h3 className="mb-1 text-sm font-extrabold text-slate-900">
                                            Dosis & Aturan Pakai
                                        </h3>
                                        <p className="text-xs leading-relaxed text-slate-600">
                                            {product.dosage}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-12 space-y-6">
                        <h2 className="text-xl font-black text-slate-900">
                            Produk Serupa
                        </h2>
                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                            {relatedProducts.map((p) => (
                                <Link
                                    key={p.id}
                                    href={`/produk/${p.slug}`}
                                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:shadow-lg"
                                >
                                    <div>
                                        <div className="mb-3 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50">
                                            <ProductImage
                                                src={p.image}
                                                alt={p.name}
                                                className="h-full w-full object-contain p-2"
                                            />
                                        </div>
                                        <h4 className="line-clamp-2 text-xs font-bold text-slate-900 hover:text-emerald-600">
                                            {p.name}
                                        </h4>
                                        <p className="mt-1 text-[11px] text-slate-500">
                                            Per {p.unit}
                                        </p>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                                        <span className="text-xs font-black text-slate-900">
                                            {formatRp(p.price)}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </StoreLayout>
    );
}
