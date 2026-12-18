import StoreLayout from '@/layouts/store-layout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    FileText,
    Heart,
    Percent,
    Pill,
    ShieldCheck,
    ShoppingCart,
    Star,
    Truck,
} from 'lucide-react';
import ProductImage from '@/components/product-image';
import React from 'react';

interface CategoryItem {
    id: number;
    name: string;
    slug: string;
    description: string;
    image?: string;
}

interface ProductItem {
    id: number;
    name: string;
    slug: string;
    price: number;
    cost_price: number;
    unit: string;
    requires_prescription: boolean;
    drug_class: string;
    stock: number;
    image?: string;
    category?: { name: string };
}

interface PromoItem {
    id: number;
    code: string;
    name: string;
    description: string;
    type: string;
    value: number;
    min_purchase: number;
}

interface TestimonialItem {
    id: number;
    name: string;
    rating: number;
    content: string;
}

interface HomeProps {
    categories: CategoryItem[];
    featuredProducts: ProductItem[];
    latestProducts: ProductItem[];
    promos: PromoItem[];
    testimonials: TestimonialItem[];
}

export default function Home({
    categories = [],
    featuredProducts = [],
    latestProducts = [],
    promos = [],
    testimonials = [],
}: HomeProps) {
    const formatRp = (num: number) => `Rp ${num.toLocaleString('id-ID')}`;

    return (
        <StoreLayout>
            <Head title="Beranda - Apotek Premysis Medika" />

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 py-16 text-white lg:py-24">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#065f46]/20 via-transparent to-transparent" />
                <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="space-y-6 lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-emerald-100">
                            <ShieldCheck className="h-4 w-4" /> Apotek Resmi
                            Berizin BPOM & Kemenkes
                        </div>
                        <h1 className="text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                            Solusi Kesehatan & Beli Obat Terpercaya Dari Rumah
                        </h1>
                        <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                            Dapatkan obat bebas, obat dengan resep dokter,
                            vitamin daya tahan tubuh, dan alat kesehatan
                            berkualitas dengan garansi 100% Asli. Pengiriman
                            cepat 1-3 jam via Kurir Instant.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                href="/produk"
                                className="group flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/30 transition-all hover:bg-emerald-800"
                            >
                                Belanja Obat Sekarang
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/promo"
                                className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                            >
                                🔥 Lihat Promo Diskon
                            </Link>
                        </div>

                        {/* Badges */}
                        <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 text-xs">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                                <span>100% Produk Asli</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Truck className="h-5 w-5 text-emerald-300" />
                                <span>Kirim 1-3 Jam</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FileText className="h-5 w-5 text-emerald-300" />
                                <span>Upload Resep Mudah</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Card Visual */}
                    <div className="hidden lg:col-span-5 lg:block">
                        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#065f46] text-xl font-bold text-white">
                                    <Pill className="h-7 w-7" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white">
                                        Apotek Premysis Medika
                                    </h3>
                                    <p className="text-xs text-slate-300">
                                        Siap Melayani 24/7
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2 rounded-xl border border-white/5 bg-slate-900/60 p-4 text-xs">
                                <div className="flex justify-between text-slate-300">
                                    <span>Status Apoteker:</span>
                                    <span className="font-bold text-emerald-400">
                                        ● Standby Verifikasi
                                    </span>
                                </div>
                                <div className="flex justify-between text-slate-300">
                                    <span>Metode Bayar:</span>
                                    <span className="font-semibold text-white">
                                        Midtrans & COD
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Banner */}
            <section className="border-b border-slate-200 bg-white py-8">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
                    <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-900">
                                Jaminan Original
                            </h4>
                            <p className="text-[11px] text-slate-500">
                                Obat resmi dari PBF terdaftar
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-900">
                                Pengiriman Cepat
                            </h4>
                            <p className="text-[11px] text-slate-500">
                                Instant area Kota Bandung
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-900">
                                Verifikasi Resep
                            </h4>
                            <p className="text-[11px] text-slate-500">
                                Oleh apoteker berpengalaman
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                            <Percent className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-900">
                                Harga Hemat
                            </h4>
                            <p className="text-[11px] text-slate-500">
                                Promo & voucher diskon harian
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                            Kategori Pilihan
                        </h2>
                        <p className="text-xs text-slate-500 sm:text-sm">
                            Cari produk kesehatan berdasarkan kategori kebutuhan
                            Anda
                        </p>
                    </div>
                    <Link
                        href="/produk"
                        className="flex items-center gap-1 text-xs font-bold text-[#065f46] hover:text-emerald-700"
                    >
                        Lihat Semua <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/produk?kategori=${cat.slug}`}
                            className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:border-[#065f46] hover:shadow-md"
                        >
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#065f46] transition-transform group-hover:scale-110">
                                <Pill className="h-6 w-6" />
                            </div>
                            <span className="line-clamp-2 text-xs leading-tight font-bold text-slate-800 group-hover:text-emerald-600">
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="border-y border-slate-200 bg-slate-100 py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                                Produk Terlaris & Rekomendasi
                            </h2>
                            <p className="text-xs text-slate-500 sm:text-sm">
                                Obat dan suplemen paling favorit pilihan
                                pelanggan
                            </p>
                        </div>
                        <Link
                            href="/produk"
                            className="flex items-center gap-1 text-xs font-bold text-[#065f46] hover:text-emerald-700"
                        >
                            Lihat Katalog Lengkap{' '}
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                        {featuredProducts.map((p) => (
                            <div
                                key={p.id}
                                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative p-4">
                                    {p.requires_prescription && (
                                        <span className="absolute top-3 left-3 rounded-md border border-rose-200 bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-700">
                                            Wajib Resep
                                        </span>
                                    )}
                                    <div className="my-2 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50 text-slate-400">
                                        <ProductImage
                                            src={p.image}
                                            alt={p.name}
                                            className="h-full w-full object-contain p-2"
                                        />
                                    </div>
                                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                                        {p.category?.name || 'Obat'}
                                    </p>
                                    <Link
                                        href={`/produk/${p.slug}`}
                                        className="block"
                                    >
                                        <h3 className="my-1 line-clamp-2 text-sm font-bold text-slate-900 transition hover:text-emerald-600">
                                            {p.name}
                                        </h3>
                                    </Link>
                                    <p className="text-xs text-slate-500">
                                        Per {p.unit}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 p-4">
                                    <div>
                                        <span className="block text-xs text-slate-400">
                                            Harga
                                        </span>
                                        <span className="text-base font-black text-slate-900">
                                            {formatRp(p.price)}
                                        </span>
                                    </div>
                                    <Link
                                        href={`/produk/${p.slug}`}
                                        className="rounded-full bg-[#065f46] p-2.5 text-white shadow-sm transition hover:bg-emerald-700"
                                        title="Lihat Detail"
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Active Promo Banner */}
            {promos.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-green-900 p-8 text-white shadow-2xl sm:p-12 md:flex-row">
                        <div className="z-10 max-w-xl space-y-4">
                            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider">
                                VOUCHER PROMO AKTIF
                            </span>
                            <h2 className="text-2xl font-black sm:text-4xl">
                                {promos[0].name}
                            </h2>
                            <p className="text-xs text-emerald-100 sm:text-sm">
                                {promos[0].description}
                            </p>
                            <div className="flex items-center gap-3 pt-2">
                                <span className="rounded-xl bg-white px-4 py-2 font-mono text-sm font-bold tracking-wider text-emerald-900 shadow">
                                    KODE: {promos[0].code}
                                </span>
                            </div>
                        </div>

                        <Link
                            href="/promo"
                            className="shrink-0 rounded-full bg-slate-900 px-8 py-4 text-sm font-extrabold text-white shadow-xl transition hover:bg-slate-800"
                        >
                            Gunakan Voucher Sekarang
                        </Link>
                    </div>
                </section>
            )}

            {/* Testimonials */}
            {testimonials.length > 0 && (
                <section className="border-t border-slate-200 bg-white py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto mb-10 max-w-xl text-center">
                            <h2 className="text-2xl font-black text-slate-900">
                                Apa Kata Pelanggan Kami?
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Ulasan jujur dari pembeli yang mempercayakan
                                kebutuhan obatnya di Apotek Premysis Medika
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {testimonials.map((t) => (
                                <div
                                    key={t.id}
                                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5"
                                >
                                    <div className="space-y-3">
                                        <div className="flex gap-1 text-amber-400">
                                            {[...Array(t.rating)].map(
                                                (_, i) => (
                                                    <Star
                                                        key={i}
                                                        className="h-4 w-4 fill-amber-400"
                                                    />
                                                ),
                                            )}
                                        </div>
                                        <p className="text-xs leading-relaxed text-slate-700 italic">
                                            "{t.content}"
                                        </p>
                                    </div>
                                    <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-bold text-slate-900">
                                        — {t.name}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </StoreLayout>
    );
}
