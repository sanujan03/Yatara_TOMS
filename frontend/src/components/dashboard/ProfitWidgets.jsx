import { useEffect, useState } from 'react';
import API from '../../services/api';
import Card from '../ui/Card';
import Table from '../ui/Table';

const ProfitWidgets = () => {
  const [summary, setSummary] = useState({ totalAmount: 0, count: 0 });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [sRes, rRes] = await Promise.all([API.get('/profits/summary'), API.get('/profits')]);
        setSummary(sRes.data || { totalAmount: 0, count: 0 });
        setRecent((rRes.data || []).slice(0, 6));
      } catch (err) {
        console.error('Failed to fetch profits', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) {
    return (
      <Card>
        <div className="text-sm text-[#E6F4F1]/70">Loading profit analytics...</div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-wide text-[#E6F4F1]/65">Total Profit</p>
          <p className="mt-2 text-3xl font-semibold text-[#E6F4F1]">LKR {Number(summary.totalAmount || 0).toLocaleString()}</p>
          <p className="mt-1 text-sm text-[#E6F4F1]/70">From {summary.count || 0} completed bookings</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide text-[#E6F4F1]/65">Recent Profits</p>
          <div className="mt-2">
            <Table
              headers={["Booking", "Amount", "Date"]}
              rows={recent.map((p) => ({
                cells: [
                  `#${String(p.bookingId?._id || p.bookingId).slice(-6)}`,
                  `LKR ${Number(p.amount || 0).toLocaleString()}`,
                  p.completedDate ? new Date(p.completedDate).toLocaleDateString() : 'N/A',
                ],
              }))}
              emptyMessage="No profits recorded"
            />
          </div>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide text-[#E6F4F1]/65">Trend (recent)</p>
          <div className="mt-4">
            <div className="flex items-end gap-2 h-24">
              {(recent.slice(0, 6).reverse() || []).map((p, idx) => {
                const amt = Number(p.amount || 0);
                const max = Math.max(...recent.map((r) => Number(r.amount || 0)), 1);
                const height = Math.round((amt / max) * 100);
                return (
                  <div key={idx} className="w-6">
                    <div className="mx-auto h-full w-full rounded-t-md bg-[#10B981]" style={{ height: `${height}%` }} />
                    <div className="mt-1 text-xs text-center text-[#E6F4F1]/65">{amt ? Math.round(amt) : ''}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProfitWidgets;
