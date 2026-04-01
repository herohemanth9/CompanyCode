import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, CreditCard as Edit, Plus, X, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';

type Job = Database['public']['Tables']['jobs']['Row'];

interface JobForm {
  id?: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience_level: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  is_internship: boolean;
  is_active: boolean;
}

export const AdminJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<JobForm>({
    title: '',
    department: '',
    location: '',
    type: 'Hybrid',
    experience_level: 'Mid-level',
    description: '',
    requirements: [],
    responsibilities: [],
    is_internship: false,
    is_active: true,
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase.from('jobs').select('*');
      if (error) throw error;
      setJobs(data || []);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error } = await supabase
          .from('jobs')
          .update({
            title: form.title,
            department: form.department,
            location: form.location,
            type: form.type,
            experience_level: form.experience_level,
            description: form.description,
            requirements: form.requirements,
            responsibilities: form.responsibilities,
            is_internship: form.is_internship,
            is_active: form.is_active,
          })
          .eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('jobs').insert([form]);
        if (error) throw error;
      }
      setShowForm(false);
      setEditingId(null);
      setForm({
        title: '',
        department: '',
        location: '',
        type: 'Hybrid',
        experience_level: 'Mid-level',
        description: '',
        requirements: [],
        responsibilities: [],
        is_internship: false,
        is_active: true,
      });
      fetchJobs();
    } catch (err) {
      console.error('Failed to save job:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await supabase.from('jobs').delete().eq('id', id);
      fetchJobs();
    } catch (err) {
      console.error('Failed to delete job:', err);
    }
  };

  const handleEdit = (job: Job) => {
    setForm({
      id: job.id,
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      experience_level: job.experience_level,
      description: job.description,
      requirements: Array.isArray(job.requirements) ? job.requirements.map(String) : [],
      responsibilities: Array.isArray(job.responsibilities) ? job.responsibilities.map(String) : [],
      is_internship: job.is_internship,
      is_active: job.is_active,
    });
    setEditingId(job.id);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold text-white">Manage Jobs</h1>
          <Button variant="primary" onClick={() => setShowForm(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add Job
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        ) : jobs.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-400 mb-4">No jobs created yet.</p>
            <Button variant="primary" onClick={() => setShowForm(true)}>
              Create First Job
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <Card key={job.id} className="flex items-center justify-between">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white">{job.title}</h3>
                  <p className="text-gray-400 text-sm">{job.department} • {job.location}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs ${job.is_active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {job.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <button onClick={() => handleEdit(job)} className="p-2 hover:bg-white/10 rounded transition-colors">
                    <Edit className="w-5 h-5 text-blue-400" />
                  </button>
                  <button onClick={() => handleDelete(job.id)} className="p-2 hover:bg-white/10 rounded transition-colors">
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
                <h2 className="text-2xl font-bold text-white">{editingId ? 'Edit Job' : 'Add New Job'}</h2>
                <button onClick={() => { setShowForm(false); setEditingId(null); }} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Job Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Department"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
                <select
                  value={form.experience_level}
                  onChange={(e) => setForm({ ...form, experience_level: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Entry-level">Entry-level</option>
                  <option value="Mid-level">Mid-level</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                </select>
                <textarea
                  placeholder="Job Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2 text-white">
                    <input type="checkbox" checked={form.is_internship} onChange={(e) => setForm({ ...form, is_internship: e.target.checked })} />
                    <span>Is Internship</span>
                  </label>
                  <label className="flex items-center space-x-2 text-white">
                    <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
                    <span>Active</span>
                  </label>
                </div>
                <div className="flex space-x-4">
                  <Button variant="primary" onClick={handleSave} className="flex-1">
                    {editingId ? 'Update' : 'Create'} Job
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
