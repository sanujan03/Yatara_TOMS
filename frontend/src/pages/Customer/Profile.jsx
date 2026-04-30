import { useState, useEffect } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import Card from '../../components/ui/Card';

const Profile = () => {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handlePwdChange = (e) => setPwd({ ...pwd, [e.target.name]: e.target.value });

  const submitProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.put('/auth/profile', form);
      toast.success('Profile updated');
      await refreshProfile();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const submitPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put('/auth/profile/password', pwd);
      toast.success('Password changed');
      setPwd({ currentPassword: '', newPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password change failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <form onSubmit={submitProfile} className="space-y-3 mb-6">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <button disabled={loading} className="bg-green-500 text-white px-4 py-2 rounded">
          Save Profile
        </button>
      </form>

      <h3 className="text-lg font-semibold mb-3">Change Password</h3>
      <form onSubmit={submitPassword} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Current Password</label>
          <input name="currentPassword" value={pwd.currentPassword} onChange={handlePwdChange} type="password" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">New Password</label>
          <input name="newPassword" value={pwd.newPassword} onChange={handlePwdChange} type="password" className="w-full border rounded px-3 py-2" />
        </div>
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">Change Password</button>
      </form>
    </Card>
  );
};

export default Profile;
