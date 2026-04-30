import { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Table from '../ui/Table';
import { FiMail, FiPhone, FiSearch, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const defaultFormState = {
  name: '',
  email: '',
  phone: '',
  password: '',
  role: 'customer',
};

const UserManagement = ({
  title,
  description,
  roles = ['customer'],
}) => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [formData, setFormData] = useState(defaultFormState);

  const canAssignRoles = roles.length > 1;

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/users');
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!search) {
      return users;
    }

    return users.filter((user) => {
      const haystack = `${user.name} ${user.email} ${user.role}`.toLowerCase();
      return haystack.includes(search.toLowerCase());
    });
  }, [search, users]);

  const resetForm = () => {
    setFormData({ ...defaultFormState, role: roles[0] || 'customer' });
    setEditingUserId(null);
  };

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      ...(formData.password ? { password: formData.password } : {}),
      role: canAssignRoles ? formData.role : roles[0] || 'customer',
    };

    try {
      if (editingUserId) {
        await API.put(`/users/${editingUserId}`, payload);
        toast.success('User updated');
      } else {
        await API.post('/users', payload);
        toast.success('User created');
      }

      resetForm();
      await fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'User save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUserId(user._id);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      password: '',
      role: user.role || roles[0] || 'customer',
    });
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Remove ${user.name}?`)) {
      return;
    }

    try {
      await API.delete(`/users/${user._id}`);
      toast.success('User removed');
      await fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const headers = ['Name', 'Email', 'Phone', 'Role', 'Actions'];

  const rows = filteredUsers.map((user) => ({
    cells: [
      <div>
        <div className="font-medium text-[#E6F4F1]">{user.name}</div>
        <div className="text-xs text-[#E6F4F1]/65">ID: {user._id.slice(-6)}</div>
      </div>,
      user.email,
      user.phone || 'N/A',
      <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#E6F4F1]">
        {user.role}
      </span>,
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleEdit(user)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => handleDelete(user)}>
          Remove
        </Button>
      </div>,
    ],
  }));

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-[#F8FFFE]">{title}</h1>
        <p className="max-w-3xl text-[#E6F4F1]/75">{description}</p>
      </div>

      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Full Name"
              name="name"
              icon={FiUser}
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              icon={FiMail}
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
            <Input
              label="Phone"
              name="phone"
              icon={FiPhone}
              value={formData.phone}
              onChange={handleChange}
              placeholder="+94 77 123 4567"
            />
            <Input
              label={editingUserId ? 'New Password' : 'Password'}
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={editingUserId ? 'Leave blank to keep current password' : 'Temporary password'}
              required={!editingUserId}
            />
          </div>

          {canAssignRoles && (
            <div className="max-w-xs">
              <label className="mb-1 block text-sm font-medium text-[#E6F4F1]/90">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="block w-full rounded-[20px] border border-[#10B981]/30 bg-[#052E2B]/55 px-4 py-3 text-[#E6F4F1] shadow-[0_0_18px_rgba(16,185,129,0.12)] backdrop-blur focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/35"
              >
                {roles.map((role) => (
                  <option key={role} value={role} className="bg-[#052E2B] text-[#E6F4F1]">
                    {role}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button type="submit" isLoading={saving}>
              {editingUserId ? 'Update User' : 'Add User'}
            </Button>
            {editingUserId && (
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel Edit
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card>
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#E6F4F1]">Manage Accounts</h2>
            <p className="text-sm text-[#E6F4F1]/70">Search and update the accounts in your scope.</p>
          </div>
          <div className="w-full md:max-w-sm">
            <Input
              icon={FiSearch}
              placeholder="Search by name, email, or role"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="rounded-[20px] border border-dashed border-[#10B981]/25 p-8 text-[#E6F4F1]/70">
            Loading users...
          </div>
        ) : (
          <Table
            headers={headers}
            rows={rows}
            emptyMessage="No users match your search"
          />
        )}
      </Card>
    </div>
  );
};

export default UserManagement;