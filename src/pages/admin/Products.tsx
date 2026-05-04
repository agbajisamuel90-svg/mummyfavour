import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { Plus, Edit, Trash2, X, Search, Filter, Package, Loader2 } from 'lucide-react';
import { Product, Category, Gender } from '../../data/mockData';
import { uploadFile } from '../../lib/storage';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const { products, deleteProduct, addProduct, updateProduct } = useShop();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const initialFormState: Omit<Product, 'id'> = {
    name: '',
    description: '',
    price: 0,
    currency: '₦',
    images: [''],
    category: 'Clothes',
    gender: 'Unisex',
    ageGroup: ['Adults'],
    sizes: [],
    colors: [],
    isFeatured: false,
    isNewArrival: false,
    stock: 0
  };

  const [formData, setFormData] = useState<Omit<Product, 'id'>>(initialFormState);

  const handleDeleteClick = (id: string) => {
    setProductToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      setIsDeleting(true);
      try {
        await deleteProduct(productToDelete);
        setDeleteModalOpen(false);
        setProductToDelete(null);
      } catch (e) {
        // Error handled in context
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'All'>('All');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, filterCategory]);

  const handleOpenAdd = () => {
    setFormData(initialFormState);
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      currency: product.currency,
      images: [...product.images],
      category: product.category,
      gender: product.gender,
      ageGroup: [...product.ageGroup],
      sizes: [...product.sizes],
      colors: [...product.colors],
      isFeatured: product.isFeatured,
      isNewArrival: product.isNewArrival,
      stock: product.stock
    });
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
      } else {
        await addProduct(formData);
      }
      setFormData(initialFormState);
      setEditingProduct(null);
      setIsModalOpen(false);
    } catch (e) {
      // Error is handled in context via toast
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadFile(file);
      setFormData({...formData, images: [url]});
      toast.success("Image uploaded successfully");
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image. Please check Supabase configuration and permissions.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold font-serif text-[#1E3A8A]">Product Management</h1>
        <button 
          onClick={handleOpenAdd}
          className="bg-[#1E3A8A] text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-[#152a66]"
        >
          <Plus size={18} className="mr-2" /> Add Product
        </button>
      </div>

      <div className="bg-white p-4 rounded-t-2xl border-x border-t border-gray-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter size={18} className="text-gray-500" />
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as Category | 'All')}
            className="w-full sm:w-auto px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]"
          >
            <option value="All">All Categories</option>
            <option value="Clothes">Clothes</option>
            <option value="Bags">Bags</option>
            <option value="Shoes">Shoes</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
      </div>
      
      <div className="bg-white rounded-b-2xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F8F9FA]">
              <tr className="text-gray-500 text-sm">
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-100">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded object-cover mr-4" />
                      <div className="font-medium text-gray-900 line-clamp-1">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 font-medium text-[#1E3A8A]">₦{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${product.stock > 10 ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'}`}>
                      {product.stock} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3 relative z-10">
                      <button type="button" onClick={() => handleOpenEdit(product)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"><Edit size={18} /></button>
                      <button type="button" onClick={() => handleDeleteClick(product.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && products.length > 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No products found matching your search.
                  </td>
                </tr>
              )}
              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <Package size={48} className="text-gray-300 mb-4" />
                      <p className="font-medium text-lg text-gray-900 mb-1">No products yet</p>
                      <p className="mb-4">Get started by adding your first product.</p>
                      <button 
                        onClick={handleOpenAdd}
                        className="bg-[#1E3A8A] text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-[#152a66]"
                      >
                        <Plus size={18} className="mr-2" /> Add Product
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex justify-center items-center p-4 pb-20 sm:p-6 overflow-hidden">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 flex-shrink-0">
              <h2 className="text-2xl font-bold font-serif text-[#1E3A8A]">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 custom-scrollbar">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]" />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea required rows={3} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A] resize-none" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₦)</label>
                    <input required type="number" min="0" value={formData.price} onChange={(e) => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                    <input required type="number" min="0" value={formData.stock} onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value as Category})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]">
                      <option value="Clothes">Clothes</option>
                      <option value="Bags">Bags</option>
                      <option value="Shoes">Shoes</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value as Gender})} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]">
                      <option value="Unisex">Unisex</option>
                      <option value="Women">Women</option>
                      <option value="Men">Men</option>
                    </select>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                    <div className="flex gap-2">
                      <input required type="text" value={formData.images[0] || ''} onChange={(e) => setFormData({...formData, images: [e.target.value]})} placeholder="https://... or upload image" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A8A]" />
                      <div className="relative overflow-hidden inline-block shrink-0">
                        <button type="button" disabled={isUploading} className="bg-gray-100 border border-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors h-full flex items-center justify-center disabled:opacity-50">
                          {isUploading ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                          {isUploading ? 'Uploading...' : 'Upload File'}
                        </button>
                        <input 
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          disabled={isUploading}
                          onChange={handleUploadFile}
                        />
                      </div>
                    </div>
                    {formData.images[0] && (
                      <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image Preview</label>
                        <div className="w-32 h-32 rounded-lg border border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center">
                          <img 
                            src={formData.images[0]} 
                            alt="Preview" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/png?text=Invalid+Image';
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="md:col-span-2 mt-2 flex flex-col sm:flex-row gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" checked={formData.isFeatured} onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})} className="w-4 h-4 text-[#1E3A8A] rounded border-gray-300 focus:ring-[#1E3A8A] accent-[#1E3A8A]" />
                      <span className="text-sm text-gray-700">Featured Product</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" checked={formData.isNewArrival} onChange={(e) => setFormData({...formData, isNewArrival: e.target.checked})} className="w-4 h-4 text-[#1E3A8A] rounded border-gray-300 focus:ring-[#1E3A8A] accent-[#1E3A8A]" />
                      <span className="text-sm text-gray-700">New Arrival</span>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 mt-6 sticky bottom-0 bg-white pb-2">
                  <button type="button" disabled={isSubmitting} onClick={() => { setIsModalOpen(false); setEditingProduct(null); }} className="px-6 py-2 border border-gray-200 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting || isUploading} className="px-6 py-2 bg-[#1E3A8A] text-white rounded-lg font-medium hover:bg-[#152a66] transition-colors disabled:opacity-50 flex items-center">
                    {isSubmitting && <Loader2 size={16} className="animate-spin mr-2" />}
                    {editingProduct ? 'Save Changes' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex justify-center items-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => { setDeleteModalOpen(false); setProductToDelete(null); }}
                disabled={isDeleting}
                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center"
              >
                {isDeleting && <Loader2 size={16} className="animate-spin mr-2" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
