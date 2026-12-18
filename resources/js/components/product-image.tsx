import { Pill } from 'lucide-react';
import { useState } from 'react';

interface ProductImageProps {
    src?: string | null;
    alt: string;
    className?: string;
}

export default function ProductImage({
    src,
    alt,
    className = '',
}: ProductImageProps) {
    const [failed, setFailed] = useState(false);
    const imageUrl = src
        ? /^https?:\/\//i.test(src)
            ? src
            : `/storage/${src}`
        : null;

    if (!imageUrl || failed) {
        return (
            <div
                className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 text-[#065f46] ${className}`}
                role="img"
                aria-label={alt}
            >
                <Pill className="h-12 w-12 opacity-70" />
                <span className="mt-2 max-w-[80%] truncate px-2 text-center text-[10px] font-bold text-slate-500">
                    {alt}
                </span>
            </div>
        );
    }

    return (
        <img
            src={imageUrl}
            alt={alt}
            className={className}
            onError={() => setFailed(true)}
        />
    );
}
