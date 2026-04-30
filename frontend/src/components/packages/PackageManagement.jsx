import { useEffect, useMemo, useState, useRef } from 'react';
import API from '../../services/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Table from '../ui/Table';
import { FiImage, FiMapPin, FiSearch, FiTag } from 'react-icons/fi';
import toast from 'react-hot-toast';

const defaultFormState = {
  name: '',
  description: '',
  destination: '',
  duration: '',
  price: '',
  maxPeople: '',
  imagesText: '',
};

const PackageManagement = ({ title, description }) => {
  const formRef = useRef(null);
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingPackageId, setEditingPackageId] = useState(null);
  const [formData, setFormData] = useState(defaultFormState);

  const fetchPackages = async () => {
    try {
      const { data } = await API.get('/packages');
      setPackages(data);
    } catch (error) {
      toast.error('Failed to load packages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const filteredPackages = useMemo(() => {
    if (!search) return packages;

    return packages.filter((pkg) => {
      const haystack = `${pkg.name} ${pkg.destination} ${pkg.description || ''}`.toLowerCase();
      return haystack.includes(search.toLowerCase());
    });
  }, [search, packages]);

  const resetForm = () => {
    setFormData(defaultFormState);
    setEditingPackageId(null);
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

    const images = formData.imagesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      name: formData.name,
      description: formData.description,
      destination: formData.destination,
      duration: formData.duration ? Number(formData.duration) : undefined,
      price: Number(formData.price),
      maxPeople: formData.maxPeople ? Number(formData.maxPeople) : undefined,
      images,
    };

    try {
      if (editingPackageId) {
        await API.put(`/packages/${editingPackageId}`, payload);
        toast.success('Package updated');
      } else {
        await API.post('/packages', payload);
        toast.success('Package created');
      }

      resetForm();
      await fetchPackages();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Package save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (pkg) => {
    setEditingPackageId(pkg._id);
    setFormData({
      name: pkg.name || '',
      description: pkg.description || '',
      destination: pkg.destination || '',
      duration: pkg.duration ?? '',
      price: pkg.price ?? '',
      maxPeople: pkg.maxPeople ?? '',
      imagesText: (pkg.images || []).join('\n'),
    });
    toast.success(`Editing: ${pkg.name}`);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDelete = async (pkg) => {
    if (!window.confirm(`Remove ${pkg.name}?`)) return;

    try {
      await API.delete(`/packages/${pkg._id}`);
      toast.success('Package removed');
      await fetchPackages();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const headers = ['Package', 'Destination', 'Duration', 'Price', 'Images', 'Actions'];

  const rows = filteredPackages.map((pkg) => ({
    cells: [
      <div>
        <div className="font-medium text-[#E6F4F1]">{pkg.name}</div>
        <div className="text-xs text-[#E6F4F1]/65">{pkg.description || 'No description'}</div>
      </div>,
      pkg.destination || 'N/A',
      pkg.duration ? `${pkg.duration} days` : 'Custom',
      `LKR ${Number(pkg.price || 0).toLocaleString()}`,
      <div className="flex flex-wrap gap-2">
        {(pkg.images || []).slice(0, 3).map((image) => (
          <img key={image} src={image} alt={pkg.name} className="h-10 w-14 rounded-lg object-cover" />
        ))}
      </div>,
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleEdit(pkg)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => handleDelete(pkg)}>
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

      <Card ref={formRef}>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Package Name" name="name" icon={FiTag} value={formData.name} onChange={handleChange} placeholder="Sigiriya Heritage Escape" required />
            <Input label="Destination" name="destination" icon={FiMapPin} value={formData.destination} onChange={handleChange} placeholder="Sigiriya" required />
            <Input label="Duration (days)" name="duration" type="number" value={formData.duration} onChange={handleChange} placeholder="2" min="1" />
            <Input label="Price (LKR)" name="price" type="number" value={formData.price} onChange={handleChange} placeholder="18000" min="0" required />
            <Input label="Max People" name="maxPeople" type="number" value={formData.maxPeople} onChange={handleChange} placeholder="6" min="1" />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#E6F4F1]/90">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full rounded-[20px] border border-[#10B981]/30 bg-[#052E2B]/55 px-4 py-3 text-[#E6F4F1] shadow-[0_0_18px_rgba(16,185,129,0.12)] backdrop-blur placeholder:text-[#E6F4F1]/55 focus:outline-none focus:ring-2 focus:ring-[#10B981]/35"
              placeholder="Describe this package and what makes it special."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#E6F4F1]/90">Image URLs</label>
            <textarea
              name="imagesText"
              value={formData.imagesText}
              onChange={handleChange}
              rows="5"
              className="w-full rounded-[20px] border border-[#10B981]/30 bg-[#052E2B]/55 px-4 py-3 text-[#E6F4F1] shadow-[0_0_18px_rgba(16,185,129,0.12)] backdrop-blur placeholder:text-[#E6F4F1]/55 focus:outline-none focus:ring-2 focus:ring-[#10B981]/35"
              placeholder="One image URL per line"
            />
            <p className="mt-2 text-xs text-[#E6F4F1]/65">Use direct image URLs for the destination photos customers will see.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" isLoading={saving}>
              {editingPackageId ? 'Update Package' : 'Add Package'}
            </Button>
            {editingPackageId && (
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
            <h2 className="text-xl font-semibold text-[#E6F4F1]">Package Catalog</h2>
            <p className="text-sm text-[#E6F4F1]/70">Search, edit, and remove travel packages.</p>
          </div>
          <div className="w-full md:max-w-sm">
            <Input icon={FiSearch} placeholder="Search by name or destination" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </div>

        {loading ? (
          <div className="rounded-[20px] border border-dashed border-[#10B981]/25 p-8 text-[#E6F4F1]/70">Loading packages...</div>
        ) : (
          <Table headers={headers} rows={rows} emptyMessage="No packages match your search" />
        )}
      </Card>
    </div>
  );
};

export default PackageManagement;