import ProductGallery from '@/components/product/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo';
import { getProductById, products } from '@/data/products';
import { notFound } from 'next/navigation';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = getProductById(Number(id));

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Left: Gallery */}
                    <div className="w-full h-auto lg:h-[80vh]">
                        <ProductGallery images={product.images} />
                    </div>

                    {/* Right: Info */}
                    <div className="w-full relative">
                        <ProductInfo product={product} />
                    </div>

                </div>
            </div>
        </div>
    );
}

// Generate static params for all products
export function generateStaticParams() {
    return products.map((product) => ({
        id: String(product.id),
    }));
}
