'use client';
 import Navbar from "@/components/Navbar";
import { fetchCategories } from "@/lib/redux/features/categorySlice";
import { fetchProductsByCategory } from "@/lib/redux/features/productSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function Home() {

  const dispatch = useAppDispatch();
  const {categories} = useAppSelector((state) => state.category);
  const {products,isLoading,error} = useAppSelector((state) => state.product);
  useEffect(() => {
    // Dispatch an action if needed
      console.log('🔍 Fetching data...');
    dispatch(fetchCategories());
    dispatch(fetchProductsByCategory(undefined));
  }, [dispatch]);


  return (
    <div className="min-h-screen bg-gray-50">
      { <Navbar /> }
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            TELEFERIC HOUSE E-Ticaret Platformuna Hoş Geldiniz
          </h1>
          <p className="text-white text-lg mb-6">
            En kaliteli ürünleri en uygun fiyatlarla bulabileceğiniz modern e-ticaret platformu
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Ürünleri İncele
          </Link>
        </div>

        {/* Categories */}
        {categories ?.data && categories.data?.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Kategoriler</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.data?.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.id}`}
                  className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition text-center"
                >
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-600 mt-2">{category.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Featured Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Öne Çıkan Ürünler</h2>
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : products?.data && products?.data.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.data.slice(0, 8).map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden"
                >
                  <div className="aspect-square bg-gray-200 relative">


                    {product.images[0]?.imageUrl && (
                      product.images.map((image) => (
                      
                      (
                        image.isMain && (
                          <img
                          key={image.id}
                        src={`https://localhost:7191/${image.imageUrl}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />)
                      )
                 
                    ))
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-blue-600">
                        {product.price.toFixed(2)} ₺
                      </span>
                      <span className="text-sm text-gray-500">{product.categoryName}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-gray-500">Henüz ürün bulunmamaktadır.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}