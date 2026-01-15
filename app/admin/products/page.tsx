'use client';
import { fetchCategories } from "@/lib/redux/features/categorySlice";
import { addProductImage, createProduct, deleteProduct, deleteProductImage, fetchProductsByCategory, updateProduct } from "@/lib/redux/features/productSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import React, { useEffect } from "react";
import toast from "react-hot-toast";

export default function AdminProductsPage() {
    const dispatch = useAppDispatch();
    const {products,isLoading} = useAppSelector((state) => state.product);
    const {categories} = useAppSelector((state) => state.category);
    

    const [showModal, setShowModal] = React.useState(false);
    const [showImageModal, setShowImageModal] = React.useState(false);
    const [editingProduct, setEditingProduct] = React.useState<any>(null);
    const [selectedProduct, setSelectedProduct] = React.useState<any>(null);
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [isMainImage, setIsMainImage] = React.useState(false);
    const [formData, setFormData] = React.useState({
        name: '',
        description: '',
        categoryId:'',
        price: 0,
        stock: 0,
    });


    useEffect(() => {
      // Dispatch an action if needed
      dispatch(fetchCategories());
      dispatch(fetchProductsByCategory(undefined));
    }, [dispatch]);




    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await dispatch(updateProduct({id: editingProduct.id, data: formData})).unwrap();
                toast.success("Ürün güncellendi!");
            } else {
                await dispatch(createProduct(formData)).unwrap();
                toast.success("Ürün oluşturuldu!");
            }
        } catch (err) {
            console.error("Ürün işlemi başarısız oldu:", err);
        }
        handleCloseModal();
    }


    const handleDelete = async (id: string) => {
        try {
            await dispatch(deleteProduct(id)).unwrap();
            toast.success("Ürün silindi!");
            dispatch(fetchProductsByCategory(undefined));
        } catch (err) {
            console.error("Ürün silme işlemi başarısız oldu:", err);
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingProduct(null);
        setFormData({
            name: '',
            description: '',
            categoryId:'',
            price: 0,
            stock: 0,
        });
    };

    const handleOpenModal = (product?: any) => {
        if (product) {
            setEditingProduct(product);
            setFormData({
                name: product.name,
                description: product.description,
                categoryId: product.categoryId,
                price: product.price,
                stock: product.stock,
            });
        } else {
            setEditingProduct(null);
            setFormData({
                name: '',
                description: '',
                categoryId:'',
                price: 0,
                stock: 0,
            });
        }
        setShowModal(true);
    };


    const handleOpenImageModal = (product: any) => {
        setSelectedProduct(product);
        setSelectedFile(null);
        setIsMainImage(false);
        setShowImageModal(true);
    };


    const handleAddImage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct || !selectedFile) return;
        try {
            await dispatch(addProductImage({productId: selectedProduct.id,imageData:{image: selectedFile,isMain: isMainImage}})).unwrap();
        
            toast.success("Resim eklendi!");
            // Refresh product images
            const updatedProducts = await dispatch(fetchProductsByCategory(undefined)).unwrap();
            const updatedProduct = updatedProducts.data.find((p: any) => p.id === selectedProduct.id);
            setSelectedProduct(updatedProduct);
            setSelectedFile(null);
            setIsMainImage(false);
        } catch (err) {
            console.error("Resim ekleme işlemi başarısız oldu:", err);
            toast.error("Resim ekleme işlemi başarısız oldu. Lütfen tekrar deneyin.");
        }


    };



    const handleDeleteImage = async (productId: string, imageId: string) => {
        try {
            await dispatch(deleteProductImage({productId, imageId})).unwrap();
            toast.success("Resim silindi!");
            // Refresh product images
            const updatedProducts = await dispatch(fetchProductsByCategory(undefined)).unwrap();
            const updatedProduct = updatedProducts.data.find((p: any) => p.id === productId);
            setSelectedProduct(updatedProduct); 
        } catch (err) {
            console.error("Resim silme işlemi başarısız oldu:", err);
            toast.error("Resim silme işlemi başarısız oldu. Lütfen tekrar deneyin.");
        }
    }


    return (
       <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Ürün Yönetimi</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
        >
          + Yeni Ürün
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Ürün
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Kategori
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Fiyat
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Stok
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products?.data.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    {product.images[0]?.imageUrl && (
                      <img
                        src={`https://localhost:7191/${product.images[0].imageUrl}`}
                        alt={product.name}
                        className="h-10 w-10 rounded object-cover mr-3"
                      />
                    )}
                    <div>
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500 line-clamp-1">
                        {product.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.categoryName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.price.toFixed(2)} ₺
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      product.stock === 0
                        ? 'bg-red-100 text-red-800'
                        : product.stock < 10
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleOpenImageModal(product)}
                    className="text-green-600 hover:text-green-900"
                  >
                    Resimler ({product.images.length})
                  </button>
                  <button
                    onClick={() => handleOpenModal(product)}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">
              {editingProduct ? 'Ürün Düzenle' : 'Yeni Ürün'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ürün Adı
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Açıklama
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kategori
                </label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                >
                  {categories?.data.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fiyat (₺)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stok
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                  {editingProduct ? 'Güncelle' : 'Ekle'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-2 px-4 rounded-lg"
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Management Modal */}
      {showImageModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full my-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                {selectedProduct.name} - Resimler
              </h2>
              <button
                onClick={() => setShowImageModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Add Image Form */}
            <form onSubmit={handleAddImage} className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold mb-3">Yeni Resim Ekle</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Resim Dosyası
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                  />
                  {selectedFile && (
                    <p className="text-sm text-gray-500 mt-1">Seçilen: {selectedFile.name}</p>
                  )}
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isMain"
                    checked={isMainImage}
                    onChange={(e) => setIsMainImage(e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="isMain" className="text-sm font-medium text-gray-700">
                    Ana resim olarak ayarla
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={!selectedFile}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg"
                >
                  Resim Ekle
                </button>
              </div>
            </form>

            {/* Image Gallery */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              <h3 className="font-bold">Mevcut Resimler ({selectedProduct.images.length})</h3>
              {selectedProduct.images.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Henüz resim eklenmemiş</p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {selectedProduct.images.map((image: any) => (
                    <div
                      key={image.id}
                      className="border rounded-lg p-3 relative group"
                    >
                      <img
                        src={`https://localhost:7291/${image.imageUrl}`}
                        alt={selectedProduct.name}
                        className="w-full h-40 object-cover rounded mb-2"
                      />
                      {image.isMain && (
                        <span className="absolute top-5 left-5 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                          Ana Resim
                        </span>
                      )}
                      <button
                        onClick={() => handleDeleteImage(selectedProduct.id, image.id)}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
                      >
                        Sil
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowImageModal(false)}
              className="mt-4 w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-2 px-4 rounded-lg"
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </div>
    );
}