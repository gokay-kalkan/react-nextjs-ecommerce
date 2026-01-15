'use client';

import Navbar from "@/components/Navbar";
import { fetchCategories } from "@/lib/redux/features/categorySlice";
import { fetchProductsByCategory } from "@/lib/redux/features/productSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useEffect, Suspense } from "react";

function ProductsContent() {
    const dispatch = useAppDispatch();
    const searchParams = useSearchParams();
    const categoryId = searchParams.get('category');

    const {products,isLoading} = useAppSelector((state) => state.product);
    const {categories} = useAppSelector((state) => state.category);

    const [selectedCategory, setSelectedCategory] = React.useState<string | undefined>(categoryId || undefined);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);
    useEffect(() => {
        dispatch(fetchProductsByCategory(selectedCategory));
    }, [dispatch, selectedCategory]);




  return (
 <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Ürünler</h1>

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(undefined)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  !selectedCategory
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Tümü
              </button>
              {categories?.data.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : products?.data && products?.data.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.data.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden"
                >
                  <div className="aspect-square bg-gray-200 relative">
                    {product.images[0]?.imageUrl && (
                      <img
                        src={`https://localhost:7191/${product.images[0].imageUrl}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-blue-600">
                        {product.price.toFixed(2)} ₺
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {product.categoryName}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                      Stok: {product.stock}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-gray-500">Bu kategoride ürün bulunmamaktadır.</p>
            </div>
          )}
        </div>
      </main>
    </div>

  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </main>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}