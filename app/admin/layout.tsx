'use client';
import { useAppSelector } from "@/lib/redux/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLayout({children}: {children: React.ReactNode}) {
    const router = useRouter();
    const {user, isAuthenticated, isLoading} = useAppSelector((state) => state.auth);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    useEffect(() => {
      if (!mounted || isLoading) {
        // Henüz mount olmadı veya yükleniyor, bekle
        return;
      }

      console.log('🔐 Admin Layout Check:');
      console.log('  isAuthenticated:', isAuthenticated);
      console.log('  isLoading:', isLoading);
      console.log('  user:', user);
      console.log('  user?.roles:', user?.roles);

      if (!isAuthenticated) {
   
        router.push('/login');
        return;
      }
      
      if (isAuthenticated && !user?.roles?.includes("Admin")) {
    
        router.push('/');
        return;
      }


    }, [isAuthenticated, isLoading, user, router, mounted]);

    // Henüz mount olmadıysa veya yükleniyorsa spinner göster
    if (!mounted || isLoading) {
        return (
          <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Yükleniyor...</p>
            </div>
          </div>
        );
    }

    // Authenticated değilse veya user yoksa hiçbir şey gösterme
    if (!isAuthenticated || !user) {
        return null;
    }

    // Admin değilse hiçbir şey gösterme
    if (!user?.roles?.includes("Admin")) {
        return null;
    }

    return (
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link href="/admin" className="flex items-center">
                  <span className="text-xl font-bold text-blue-600">Admin Panel</span>
                </Link>
                
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link
                    href="/admin"
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/admin/products"
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >
                    Ürünler
                  </Link>
                  <Link
                    href="/admin/categories"
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >
                    Kategoriler
                  </Link>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {user?.firstName} {user?.lastName}
                </span>
                <Link
                  href="/"
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Ana Sayfa
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    );
}