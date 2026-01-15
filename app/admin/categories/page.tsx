'use client';
import { createCategory, deleteCategory, fetchCategories, updateCategory } from "@/lib/redux/features/categorySlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
export default function AdminCategoriesPage() {

    const dispatch = useAppDispatch();
    const {categories,isLoading} = useAppSelector((state) => state.category);

    const [showModal, setShowModal] = React.useState(false);
    const [editingCategory, setEditingCategory] = React.useState<any>(null);
    const [formData, setFormData] = React.useState({
        name: '',
        description: '',
    });

    useEffect(() => {
      dispatch(fetchCategories());
    }, [dispatch]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Handle create or update category
        try {
            if (editingCategory) {
                await dispatch(updateCategory({id: editingCategory.id, data: formData})).unwrap();  
                toast.success("Kategori güncellendi!");
            } else {
                // Create category logic here
                await dispatch(createCategory(formData)).unwrap();
                toast.success("Kategori oluşturuldu!");
            }
        }
        catch (err) {
            console.error("Kategori işlemi başarısız oldu:", err);
            toast.error("Kategori işlemi başarısız oldu. Lütfen tekrar deneyin.");
        }
        handleCloseModal();
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingCategory(null);
        setFormData({
            name: '',
            description: '',
        });
    };

    const handleDelete = async (id: string) => {
        // Handle delete category
        try {
            // Dispatch delete action
            await dispatch(deleteCategory(id)).unwrap();
            dispatch(fetchCategories());
            toast.success("Kategori silindi!");
        } catch (err) {
            console.error("Kategori silme işlemi başarısız oldu:", err);
            toast.error("Kategori silme işlemi başarısız oldu. Lütfen tekrar deneyin.");
        }
    };


const handleOpenModal = (category?: any) => {
        if (category) {
            setEditingCategory(category);
            setFormData({
                name: category.name,
                description: category.description,
            });
        } else {
            setEditingCategory(null);
            setFormData({
                name: '',
                description: '',
            });
        }
        setShowModal(true);
    };

    return (
          <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Kategori Yönetimi</h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
        >
          + Yeni Kategori
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories?.data.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                  ? ürün
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {category.description}
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleOpenModal(category)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">
              {editingCategory ? 'Kategori Düzenle' : 'Yeni Kategori'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kategori Adı
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  required
                />
              </div>
              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                  {editingCategory ? 'Güncelle' : 'Ekle'}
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
    </div>
    );
}