import { useEffect, useState } from 'react';
import API from '../../services/api';
import Card from '../../components/ui/Card';
import Table from '../../components/ui/Table';
import ProfitWidgets from '../../components/dashboard/ProfitWidgets';

const StaffDashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const { data } = await API.get('/users');
        setCustomers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const recentCustomers = [...customers]
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#F8FFFE]">Staff Dashboard</h1>
        <p className="text-[#E6F4F1]/70">Focused view for customer account management.</p>
      </div>

      {loading ? (
        <div className="glass-surface rounded-[20px] p-6 text-[#E6F4F1]/70">Loading dashboard...</div>
      ) : (
        <>
          <ProfitWidgets />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <p className="text-xs uppercase tracking-wide text-[#E6F4F1]/65">Customers</p>
              <p className="mt-2 text-3xl font-semibold text-[#E6F4F1]">{customers.length}</p>
              <p className="mt-2 text-sm text-[#E6F4F1]/70">Accounts currently in your management scope.</p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-wide text-[#E6F4F1]/65">Latest Signups</p>
              <p className="mt-2 text-3xl font-semibold text-[#E6F4F1]">{recentCustomers.length}</p>
              <p className="mt-2 text-sm text-[#E6F4F1]/70">Recently created customer profiles.</p>
            </Card>
          </div>

          <Card>
            <h2 className="mb-4 text-xl font-semibold text-[#E6F4F1]">Recent Customers</h2>
            <Table
              headers={['Customer', 'Email', 'Phone', 'Joined']}
              rows={recentCustomers.map((customer) => ({
                cells: [
                  customer.name,
                  customer.email,
                  customer.phone || 'N/A',
                  customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : 'N/A',
                ],
              }))}
              emptyMessage="No customers available"
            />
          </Card>
        </>
      )}
    </div>
  );
};

export default StaffDashboard;