import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Mail } from 'lucide-react';
import { Card } from '../components/Card';
import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';

type Contact = Database['public']['Tables']['contacts']['Row'];

export const AdminContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setContacts(data || []);
    } catch (err) {
      console.error('Failed to fetch contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-12">Contact Submissions</h1>

        {contacts.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-400">No contact submissions yet.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact, index) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-white">{contact.name}</h3>
                        <a href={`mailto:${contact.email}`} className="text-blue-400 hover:text-blue-300 flex items-center space-x-1">
                          <Mail className="w-4 h-4" />
                          <span>{contact.email}</span>
                        </a>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${contact.status === 'new' ? 'bg-blue-500/20 text-blue-400' : contact.status === 'contacted' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                        {contact.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Project Description:</p>
                      <p className="text-gray-300">{contact.project_description}</p>
                    </div>
                    <p className="text-gray-500 text-xs">
                      Submitted: {new Date(contact.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
