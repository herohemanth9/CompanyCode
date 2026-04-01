import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, CreditCard as Edit, Plus, X, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';

type Project = Database['public']['Tables']['projects']['Row'];

interface ProjectForm {
  id?: string;
  title: string;
  client: string;
  year: number;
  category: string;
  description: string;
  results: string;
  technologies: string[];
  image_url: string;
  is_featured: boolean;
}

export const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>({
    title: '',
    client: '',
    year: new Date().getFullYear(),
    category: '',
    description: '',
    results: '',
    technologies: [],
    image_url: '',
    is_featured: false,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase.from('projects').select('*');
      if (error) throw error;
      setProjects(data || []);
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error } = await supabase
          .from('projects')
          .update({
            title: form.title,
            client: form.client,
            year: form.year,
            category: form.category,
            description: form.description,
            results: form.results,
            technologies: form.technologies,
            image_url: form.image_url,
            is_featured: form.is_featured,
          })
          .eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('projects').insert([form]);
        if (error) throw error;
      }
      setShowForm(false);
      setEditingId(null);
      setForm({
        title: '',
        client: '',
        year: new Date().getFullYear(),
        category: '',
        description: '',
        results: '',
        technologies: [],
        image_url: '',
        is_featured: false,
      });
      fetchProjects();
    } catch (err) {
      console.error('Failed to save project:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await supabase.from('projects').delete().eq('id', id);
      fetchProjects();
    } catch (err) {
      console.error('Failed to delete project:', err);
    }
  };

  const handleEdit = (project: Project) => {
    setForm({
      id: project.id,
      title: project.title,
      client: project.client,
      year: project.year,
      category: project.category,
      description: project.description,
      results: project.results,
      technologies: Array.isArray(project.technologies) ? project.technologies.map(String) : [],
      image_url: project.image_url || '',
      is_featured: project.is_featured,
    });
    setEditingId(project.id);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold text-white">Manage Projects</h1>
          <Button variant="primary" onClick={() => setShowForm(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add Project
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-400 mb-4">No projects created yet.</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>
              Create First Project
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id} className="flex items-center justify-between">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="text-gray-400 text-sm">{project.client} • {project.year}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {project.is_featured && (
                    <span className="px-3 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400">Featured</span>
                  )}
                  <button onClick={() => handleEdit(project)} className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Edit className="w-5 h-5 text-blue-400" />
                  </button>
                  <button onClick={() => handleDelete(project.id)} className="p-2 hover:bg-white/10 rounded transition-colors">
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
                <h2 className="text-2xl font-bold text-white">{editingId ? 'Edit Project' : 'Add New Project'}</h2>
                <button onClick={() => { setShowForm(false); setEditingId(null); }} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Client Name"
                  value={form.client}
                  onChange={(e) => setForm({ ...form, client: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="number"
                  placeholder="Year"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Category (AI/Engineering/Platform)"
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
                  rows={3}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <textarea
                  placeholder="Results"
                  value={form.results}
                  onChange={(e) => setForm({ ...form, results: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Technologies (comma-separated)</label>
                  <textarea
                    placeholder="React, Node.js, PostgreSQL"
                    value={form.technologies.join(', ')}
                    onChange={(e) => setForm({ ...form, technologies: e.target.value.split(',').map(t => t.trim()) })}
                    rows={2}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <label className="flex items-center space-x-2 text-white">
                  <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
                  <span>Featured on Homepage</span>
                </label>
                <div className="flex space-x-4">
                  <Button variant="primary" onClick={handleSave} className="flex-1">
                    {editingId ? 'Update' : 'Create'} Project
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
