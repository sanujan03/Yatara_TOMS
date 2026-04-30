import { useEffect, useMemo, useState, useRef } from 'react';
import API from '../../services/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Table from '../ui/Table';
import { FiSearch, FiTruck, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const defaultFormState = {
  model: '',
  registrationNumber: '',
  capacity: '',
  driverName: '',
  driverPhone: '',
  isAvailable: true,
};

const VehicleManagement = ({ title, description }) => {
  const formRef = useRef(null);
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingVehicleId, setEditingVehicleId] = useState(null);
  const [formData, setFormData] = useState(defaultFormState);

  const fetchVehicles = async () => {
    try {
      const { data } = await API.get('/vehicles');
      setVehicles(data);
    } catch (error) {
      toast.error('Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const filteredVehicles = useMemo(() => {
    if (!search) return vehicles;

    return vehicles.filter((vehicle) => {
      const haystack = `${vehicle.model} ${vehicle.registrationNumber} ${vehicle.driverName || ''}`.toLowerCase();
      return haystack.includes(search.toLowerCase());
    });
  }, [search, vehicles]);

  const resetForm = () => {
    setFormData(defaultFormState);
    setEditingVehicleId(null);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    const payload = {
      model: formData.model,
      registrationNumber: formData.registrationNumber,
      capacity: formData.capacity ? Number(formData.capacity) : undefined,
      driverName: formData.driverName,
      driverPhone: formData.driverPhone,
      isAvailable: Boolean(formData.isAvailable),
    };

    try {
      if (editingVehicleId) {
        await API.put(`/vehicles/${editingVehicleId}`, payload);
        toast.success('Vehicle updated');
      } else {
        await API.post('/vehicles', payload);
        toast.success('Vehicle created');
      }

      resetForm();
      await fetchVehicles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Vehicle save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (vehicle) => {
    setEditingVehicleId(vehicle._id);
    setFormData({
      model: vehicle.model || '',
      registrationNumber: vehicle.registrationNumber || '',
      capacity: vehicle.capacity ?? '',
      driverName: vehicle.driverName || '',
      driverPhone: vehicle.driverPhone || '',
      isAvailable: Boolean(vehicle.isAvailable),
    });
    toast.success(`Editing: ${vehicle.model}`);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDelete = async (vehicle) => {
    if (!window.confirm(`Remove ${vehicle.model}?`)) {
      return;
    }

    try {
      await API.delete(`/vehicles/${vehicle._id}`);
      toast.success('Vehicle removed');
      await fetchVehicles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const headers = ['Model', 'Reg No.', 'Capacity', 'Driver', 'Status', 'Actions'];

  const rows = filteredVehicles.map((vehicle) => ({
    cells: [
      <div>
        <div className="font-medium text-[#E6F4F1]">{vehicle.model}</div>
        <div className="text-xs text-[#E6F4F1]/65">ID: {vehicle._id.slice(-6)}</div>
      </div>,
      vehicle.registrationNumber,
      vehicle.capacity || 'N/A',
      <div>
        <div className="text-[#E6F4F1]">{vehicle.driverName || 'Unassigned'}</div>
        <div className="text-xs text-[#E6F4F1]/65">{vehicle.driverPhone || 'No phone'}</div>
      </div>,
      <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${vehicle.isAvailable ? 'border-green-300 bg-green-100 text-green-800' : 'border-red-300 bg-red-100 text-red-800'}`}>
        {vehicle.isAvailable ? 'Available' : 'Unavailable'}
      </span>,
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleEdit(vehicle)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => handleDelete(vehicle)}>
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
            <Input label="Model" name="model" icon={FiTruck} value={formData.model} onChange={handleChange} placeholder="Toyota Hiace" required />
            <Input label="Registration Number" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="ABC-1234" required />
            <Input label="Capacity" name="capacity" type="number" value={formData.capacity} onChange={handleChange} placeholder="8" min="1" />
            <Input label="Driver Name" name="driverName" icon={FiUser} value={formData.driverName} onChange={handleChange} placeholder="Driver name" />
            <Input label="Driver Phone" name="driverPhone" value={formData.driverPhone} onChange={handleChange} placeholder="+94 77 123 4567" />
            <label className="flex items-center gap-3 rounded-[20px] border border-[#10B981]/30 bg-[#052E2B]/55 px-4 py-3 text-[#E6F4F1] shadow-[0_0_18px_rgba(16,185,129,0.12)] backdrop-blur">
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
                className="h-4 w-4 rounded border-[#10B981]/50 bg-[#052E2B] text-[#10B981] focus:ring-[#10B981]"
              />
              <span>Available for booking</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" isLoading={saving}>
              {editingVehicleId ? 'Update Vehicle' : 'Add Vehicle'}
            </Button>
            {editingVehicleId && (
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
            <h2 className="text-xl font-semibold text-[#E6F4F1]">Fleet Inventory</h2>
            <p className="text-sm text-[#E6F4F1]/70">Search, update, and remove vehicles in your scope.</p>
          </div>
          <div className="w-full md:max-w-sm">
            <Input icon={FiSearch} placeholder="Search by model, reg no., driver" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </div>

        {loading ? (
          <div className="rounded-[20px] border border-dashed border-[#10B981]/25 p-8 text-[#E6F4F1]/70">Loading vehicles...</div>
        ) : (
          <Table headers={headers} rows={rows} emptyMessage="No vehicles match your search" />
        )}
      </Card>
    </div>
  );
};

export default VehicleManagement;