import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, CreditCard as Edit, Plus, X, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';

type Product = Database['public']['Tables']['products']['Row'];

interface ProductForm {
  id?: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  image_url: string;
  is_active: boolean;
}

export const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>({
    title: '',
    category: '',
    description: '',
    features: [],
    image_url: '',
    is_active: true,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error } = await supabase
          .from('products')
          .update({
            title: form.title,
            category: form.category,
            description: form.description,
            features: form.features,
            image_url: form.image_url,
            is_active: form.is_active,
          })
          .eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('products').insert([form]);
        if (error) throw error;
      }
      setShowForm(false);
      setEditingId(null);
      setForm({
        title: '',
        category: '',
        description: '',
        features: [],
        image_url: '',
        is_active: true,
      });
      fetchProducts();
    } catch (err) {
      console.error('Failed to save product:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await supabase.from('products').delete().eq('id', id);
      fetchProducts();
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const handleEdit = (product: Product) => {
    setForm({
      id: product.id,
      title: product.title,
      category: product.category,
      description: product.description,
      features: Array.isArray(product.features) ? product.features.map(String) : [],
      image_url: product.image_url || '',
      is_active: product.is_active,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold text-white">Manage Products</h1>
          <Button variant="primary" onClick={() => setShowForm(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add Product
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-400 mb-4">No products created yet.</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>
              Create First Product
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <Card key={product.id} className="flex items-center justify-between">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white">{product.title}</h3>
                  <p className="text-gray-400 text-sm">{product.category}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs ${product.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {product.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <button onClick={() => handleEdit(product)} className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Edit className="w-5 h-5 text-blue-400" />
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Trash2 className="w-5 h-5 text-red-400" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={() => { setShowForm(false); setEditingId(null); }} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Product Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Features (comma-separated)</label>
                  <textarea
                    placeholder="Feature 1, Feature 2, Feature 3"
                    value={form.features.join(', ')}
                    onChange={(e) => setForm({ ...form, features: e.target.value.split(',').map(f => f.trim()) })}
                    rows={3}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <label className="flex items-center space-x-2 text-white">
                  <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
                  <span>Active</span>
                </label>
                <div className="flex space-x-4">
                  <Button variant="primary" onClick={handleSave} className="flex-1">
                    {editingId ? 'Update' : 'Create'} Product
                  </Button>
                  <Button variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
