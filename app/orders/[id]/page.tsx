'use client';
import Navbar from "@/components/Navbar";
import { fetchOrderById } from "@/lib/redux/features/orderSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";



const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'bg-green-100 text-green-800';
    case 'Pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'Failed':
      return 'bg-red-100 text-red-800';
    case 'Processing':
      return 'bg-blue-100 text-blue-800';
    case 'Shipped':
      return 'bg-purple-100 text-purple-800';
    case 'Delivered':
      return 'bg-green-100 text-green-800';
    case 'Cancelled':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string) => {
  const statusMap: { [key: string]: string } = {
    'Completed': 'Ödeme Tamamlandı',
    'Pending': 'Ödeme Bekleniyor',
    'Failed': 'Ödeme Başarısız',
    'Processing': 'Hazırlanıyor',
    'Shipped': 'Kargoda',
    'Delivered': 'Teslim Edildi',
    'Cancelled': 'İptal Edildi',
  };
  return statusMap[status] || status;
};



export default function OrderDetailPage(){


    const router = useRouter();
    const params = useParams();
    const dispatch = useAppDispatch();
    const {currentOrder,isLoading,error} = useAppSelector((state) => state.order);
    
    const {user,isAuthenticated} = useAppSelector((state) => state.auth);
    const orderId = Array.isArray(params.id) ? params.id[0] : params.id;

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }
        if (orderId) {
            dispatch(fetchOrderById(orderId));
        }
    }, [dispatch, orderId, isAuthenticated, router]);



    if (isLoading || !currentOrder) {
        return <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500">Yükleniyor...</p>
        </div>;
    }





    return (
         <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2">
            <li><a href="/orders" className="text-blue-600 hover:underline">Siparişlerim</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-semibold">Sipariş #{currentOrder.id}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-lg shadow p-6">
          {/* Header */}
          <div className="border-b pb-4 mb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">Sipariş #{currentOrder.id}</h1>
                <p className="text-gray-600">
                  Sipariş Tarihi: {new Date(currentOrder.createdAt).toLocaleDateString('tr-TR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <div className="flex space-x-2 mt-2 md:mt-0">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentOrder.paymentStatus)}`}>
                  {getStatusText(currentOrder.paymentStatus)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentOrder.orderStatus)}`}>
                  {getStatusText(currentOrder.orderStatus)}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3">Teslimat Bilgileri</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold">{currentOrder.shippingFullName}</p>
              <p className="text-gray-700">{currentOrder.shippingPhone}</p>
              <p className="text-gray-700 mt-2">
                {currentOrder.shippingAddressLine}<br />
                {currentOrder.shippingDistrict}/{currentOrder.shippingCity}
                {currentOrder.shippingZipCode && ` ${currentOrder.shippingZipCode}`}
              </p>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3">Sipariş Detayları</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ürün</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Adet</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Birim Fiyat</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Toplam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentOrder.orderItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm">{item.productName}</td>
                      <td className="px-4 py-3 text-sm text-center">{item.quantity}</td>
                      <td className="px-4 py-3 text-sm text-right">{item.price.toFixed(2)} ₺</td>
                      <td className="px-4 py-3 text-sm text-right font-semibold">
                        {(item.price * item.quantity).toFixed(2)} ₺
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Info */}
          <div className="border-t pt-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-end">
              <div>
                {currentOrder.paymentId && (
                  <p className="text-sm text-gray-600">
                    Ödeme ID: <span className="font-mono">{currentOrder.paymentId}</span>
                  </p>
                )}
              </div>
              <div className="mt-4 md:mt-0">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-semibold">Toplam Tutar:</span>
                  <span className="text-3xl font-bold text-gray-900 ml-4">
                    {currentOrder.totalAmount.toFixed(2)} ₺
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-6 pt-6 border-t">
            <button
              onClick={() => router.push('/orders')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Siparişlerime Dön
            </button>
          </div>
        </div>
      </main>
    </div>
    );
}