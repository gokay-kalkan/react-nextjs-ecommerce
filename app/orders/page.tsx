'use client';
import Navbar from "@/components/Navbar";
import { fetchOrders } from "@/lib/redux/features/orderSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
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




export default function OrderPage() {

    const router = useRouter();
    const dispatch = useAppDispatch();
    const {orders, isLoading} = useAppSelector((state) => state.order);
    const {user} = useAppSelector((state) => state.auth);


    useEffect(() => {
        if (!user) {
            router.push('/login');
            return;
        }
        dispatch(fetchOrders());
    }, [dispatch,user, router]);

    if (isLoading) {
        return(
    <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-96">
          <div className="text-xl">Yükleniyor...</div>
        </div>
      </div>
        );
    }


    return (
        <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6">Siparişlerim</h1>

        {orders && orders.data.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">Henüz siparişiniz bulunmuyor.</p>
            <button
              onClick={() => router.push('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Alışverişe Başla
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders?.data.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold">Sipariş #{order.paymentId}</h2>
                    <p className="text-gray-600 text-sm">
                      {new Date(order.createdAt).toLocaleDateString('tr-TR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="flex space-x-2 mt-2 lg:mt-0">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.paymentStatus)}`}>
                      {getStatusText(order.paymentStatus)}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.orderStatus)}`}>
                      {getStatusText(order.orderStatus)}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h3 className="font-semibold mb-2">Teslimat Adresi</h3>
                      <p className="text-sm text-gray-600">
                        {order.shippingFullName}<br />
                        {order.shippingAddressLine}<br />
                        {order.shippingDistrict}/{order.shippingCity}
                        {order.shippingZipCode && ` - ${order.shippingZipCode}`}<br />
                        {order.shippingPhone}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Ürünler</h3>
                      <div className="space-y-1">
                        {order.orderItems.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-gray-600">
                              {item.productName} x{item.quantity}
                            </span>
                            <span className="text-gray-800 font-medium">
                              {(item.price * item.quantity).toFixed(2)} ₺
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-3 flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      {order.paymentId && <span>Ödeme ID: {order.paymentId}</span>}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {order.totalAmount.toFixed(2)} ₺
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => router.push(`/orders/${order.id}`)}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Sipariş Detayı →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
    );
}