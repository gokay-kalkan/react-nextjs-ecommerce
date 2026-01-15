'use client';
import Navbar from "@/components/Navbar";
import { addToBasketItem } from "@/lib/redux/features/basketSlice";
import { fetchProductById } from "@/lib/redux/features/productSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import  toast  from "react-hot-toast";
export const dynamic = 'force-dynamic';

export default function ProductDetailPage(){
    const params = useParams();
    const router = useRouter();
    const dispatch = useAppDispatch();
    const productId = Array.isArray(params.id) ? params.id[0] : params.id;
    const {selectedProduct:product,isLoading} = useAppSelector((state) => state.product);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (productId) {
            dispatch(fetchProductById(productId));
        }
    }, [dispatch, productId]);

    const handleAddToBasket = async () => {
    console.log("🔵 Button clicked");
    console.log("🔵 ProductId:", productId);
    console.log("🔵 Quantity:", quantity);
    
    try {
        const result = await dispatch(addToBasketItem({
            productId: productId || "",
            quantity: quantity
        })).unwrap(); // 👈 unwrap() ekleyin - bu gerçek hatayı yakalar
        
        console.log("🟢 Dispatch result:", result);
        toast.success('Ürün sepete eklendi');
    } catch (err) {
        console.error("🔴 Sepete ekleme hatası:", err);
        toast.error("Sepete ekleme başarısız: " +"Bilinmeyen hata");
    }
}

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div className="px-4 py-6 sm:px-0">
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </div>
        </main>
    </div>
        );
    }
    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div className="px-4 py-6 sm:px-0">
                <p className="text-center text-gray-600">Ürün bulunamadı.</p>
            </div>
        </main>
    </div>
        );
    }

    const fullImageUrl = product.images.length > 0 ? `https://localhost:7191/${product.images[selectedImageIndex].imageUrl}` : null;





    return (
          <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center"
        >
          ← Geri Dön
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                {fullImageUrl && (
                  <img
                    src={fullImageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              
              {/* Image Thumbnails */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square bg-gray-200 rounded overflow-hidden border-2 ${
                        selectedImageIndex === index
                          ? 'border-blue-600'
                          : 'border-transparent'
                      }`}
                    >
                      <img
                        src={`https://teleferichouse.com${image.imageUrl}`}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-2">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  {product.categoryName}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <p className="text-gray-600 mb-6">{product.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  {product.price.toFixed(2)} ₺
                </span>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Stok Durumu:{' '}
                  <span
                    className={`font-semibold ${
                      product.stock > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {product.stock > 0 ? `${product.stock} adet` : 'Tükendi'}
                  </span>
                </p>
              </div>

              {/* Quantity and Add to Cart */}
              {product.stock > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <label className="text-gray-700 font-medium">Adet:</label>
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 text-center border-x py-2"
                        min="1"
                        max={product.stock}
                      />
                      <button
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                  type="button"
                   onClick={() => {
        handleAddToBasket();
    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
                  >
                    Sepete Ekle
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
    );
}