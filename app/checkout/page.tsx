'use client';
import Navbar from "@/components/Navbar";
import { createAddress, fetchAllAddresses } from "@/lib/redux/features/adressSlice";
import { clearBasket, fetchBasket } from "@/lib/redux/features/basketSlice";
import { createOrder } from "@/lib/redux/features/orderSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

export default function CheckoutPage(){

    const router = useRouter();
    const dispatch = useAppDispatch();
    const {basket} = useAppSelector((state) => state.basket);
    const {addresses} = useAppSelector((state) => state.address);
    const {user} = useAppSelector((state) => state.auth);
    const {isLoading} = useAppSelector((state) => state.order);
    const [step, setStep] = useState(1); // 1: Address, 2: Payment
    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [addressForm, setAddressForm] = useState({
        fullName: user ? `${user.firstName} ${user.lastName}` : '',
        phoneNumber: '',
        city: '',
        district: '',
        addressLine: '',
        zipCode: '',
        isDefault: false,
    });
    const [cardForm, setCardForm] = useState({
        cardHolderName: 'Gökay Kalkan',
        cardNumber: '5528790000000008',
        expireMonth: '12',
        expireYear: '30',
        cvc: '333',
    });


    useEffect(() => {
        if (!user) {
            router.push('/login');
            toast.error('Lütfen ödeme yapmadan önce giriş yapın.');
            return;
        }
        dispatch(fetchAllAddresses());
        dispatch(fetchBasket());
    }, [dispatch,user,router]);


    useEffect(() => {
        if (addresses && addresses.data.length > 0 && !selectedAddressId) {
            const defaultAddress = addresses.data.find(addr => addr.isDefault);
            setSelectedAddressId(defaultAddress ? defaultAddress.id : addresses.data[0].id);
        }
    }, [addresses]);


const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const resultAction = await dispatch(createAddress(addressForm));
        
        if (createAddress.fulfilled.match(resultAction)) {
            const responseData = resultAction.payload as any;
            
            
            const newAddressId = responseData?.id;
            
         
            
            if (newAddressId) {
                setSelectedAddressId(newAddressId);
                toast.success('Adres başarıyla eklendi');
            }
            
            setShowAddressForm(false);
            setAddressForm({
                fullName: user ? `${user.firstName} ${user.lastName}` : '',
                phoneNumber: '',
                city: '',
                district: '',
                addressLine: '',
                zipCode: '',
                isDefault: false,
            });
         
            dispatch(fetchAllAddresses());
        }
    } catch (err) {
        console.error(" Address creation failed:", err);
        toast.error("Adres oluşturma işlemi başarısız oldu.");
    }
}

    const handleContinueToPayment = () => {
        if (!selectedAddressId || !basket || basket.items.length === 0) {
            toast.error('Lütfen bir adres seçin ve sepetinizin boş olmadığından emin olun.');
            return;
        }

        if (selectedAddressId) {
            setStep(2);
        }
    }

    const handleSubmitOrder = async (e: React.FormEvent) => {
        e.preventDefault();
         if (!selectedAddressId || !basket || basket.items.length === 0) {
            toast.error('Lütfen bir adres seçin ve sepetinizin boş olmadığından emin olun.');
            return;
        }

        try {
            await dispatch(createOrder({addressId: selectedAddressId, items: basket.items,card: cardForm})).unwrap();
                  // Implement order submission logic here
            await dispatch(clearBasket());
            toast.success('Sipariş başarıyla oluşturuldu!');
            router.push('/orders');
        }
        catch (err) {
            console.error("Order submission failed:", err);
            toast.error("Sipariş oluşturma işlemi başarısız oldu. Lütfen tekrar deneyin.");
            return;
        }
  
    }

    const total = basket ? basket.items.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0;

    return(
        <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2">
            <li><a href="/basket" className="text-blue-600 hover:underline">Sepet</a></li>
            <li className="text-gray-400">/</li>
            <li className={step === 1 ? 'text-gray-900 font-semibold' : 'text-gray-500'}>Teslimat Adresi</li>
            <li className="text-gray-400">/</li>
            <li className={step === 2 ? 'text-gray-900 font-semibold' : 'text-gray-500'}>Ödeme Bilgileri</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Form */}
          <div className="lg:col-span-2">
            {step === 1 ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-4">Teslimat Adresi</h2>

                {addresses?.data && addresses?.data.length > 0 && !showAddressForm && (
                  <div className="space-y-3 mb-4">
                    {addresses.data.map((address) => (
                      <label
                        key={address.id}
                        className={`block p-4 border-2 rounded-lg cursor-pointer ${
                          selectedAddressId === address.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          value={address.id}
                          checked={selectedAddressId === address.id}
                          onChange={() => setSelectedAddressId(address.id)}
                          className="mr-3"
                        />
                        <div className="inline-block">
                          <div className="font-semibold">
                            {address.fullName} {address.isDefault && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Varsayılan</span>}
                          </div>
                          <div className="text-sm text-gray-600">{address.phoneNumber}</div>
                          <div className="text-sm text-gray-600">
                            {address.addressLine}, {address.district}/{address.city}
                            {address.zipCode && ` - ${address.zipCode}`}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-blue-600 hover:text-blue-700 font-medium mb-4"
                  >
                    + Yeni Adres Ekle
                  </button>
                )}

                {showAddressForm && (
                  <form onSubmit={handleAddressSubmit} className="space-y-4 mb-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Ad Soyad</label>
                        <input
                          type="text"
                          value={addressForm.fullName}
                          onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Telefon</label>
                        <input
                          type="tel"
                          value={addressForm.phoneNumber}
                          onChange={(e) => setAddressForm({ ...addressForm, phoneNumber: e.target.value })}
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">İl</label>
                        <input
                          type="text"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">İlçe</label>
                        <input
                          type="text"
                          value={addressForm.district}
                          onChange={(e) => setAddressForm({ ...addressForm, district: e.target.value })}
                          className="w-full border rounded-lg px-3 py-2"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Adres</label>
                      <textarea
                        value={addressForm.addressLine}
                        onChange={(e) => setAddressForm({ ...addressForm, addressLine: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2"
                        rows={3}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Posta Kodu (Opsiyonel)</label>
                      <input
                        type="text"
                        value={addressForm.zipCode}
                        onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2"
                      />
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isDefault"
                        checked={addressForm.isDefault}
                        onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                        className="mr-2"
                      />
                      <label htmlFor="isDefault" className="text-sm">Varsayılan adres olarak kaydet</label>
                    </div>
                    <div className="flex space-x-3">
                      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
                        Kaydet
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg"
                      >
                        İptal
                      </button>
                    </div>
                  </form>
                )}

                <button
                  onClick={handleContinueToPayment}
                  disabled={!selectedAddressId}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg"
                >
                  Ödemeye Geç
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-4">Ödeme Bilgileri</h2>

                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Kart Üzerindeki İsim</label>
                    <input
                      type="text"
                      value={cardForm.cardHolderName}
                      onChange={(e) => setCardForm({ ...cardForm, cardHolderName: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2"
                      placeholder="Ad Soyad"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Kart Numarası</label>
                    <input
                      type="text"
                      value={cardForm.cardNumber}
                      onChange={(e) => setCardForm({ ...cardForm, cardNumber: e.target.value.replace(/\s/g, '') })}
                      className="w-full border rounded-lg px-3 py-2"
                      placeholder="1234 5678 9012 3456"
                      maxLength={16}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Ay</label>
                      <input
                        type="text"
                        value={cardForm.expireMonth}
                        onChange={(e) => setCardForm({ ...cardForm, expireMonth: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="MM"
                        maxLength={2}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Yıl</label>
                      <input
                        type="text"
                        value={cardForm.expireYear}
                        onChange={(e) => setCardForm({ ...cardForm, expireYear: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="YY"
                        maxLength={2}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">CVV</label>
                      <input
                        type="text"
                        value={cardForm.cvc}
                        onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="123"
                        maxLength={3}
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
                    <strong>Test Kart Bilgileri:</strong><br />
                    Kart No: 5528790000000008<br />
                    Ay/Yıl: 12/30<br />
                    CVV: 123
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-3 rounded-lg"
                    >
                      Geri
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg"
                    >
                      {isLoading ? 'İşleniyor...' : 'Ödemeyi Tamamla'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Right Side - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h3 className="text-xl font-bold mb-4">Sipariş Özeti</h3>
              <div className="space-y-2 mb-4">
                {basket?.items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span>{item.productName} x{item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)} ₺</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-xl font-bold">
                  <span>Toplam:</span>
                  <span>{total.toFixed(2)} ₺</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    );
}