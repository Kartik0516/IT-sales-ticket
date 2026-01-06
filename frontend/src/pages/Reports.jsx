import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Reports() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        const token = userData?.token;

        if (!token) {
          console.error("⚠️ No token found in localStorage");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:5000/api/tickets", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setTickets(res.data);
      } catch (err) {
        console.error("❌ Error fetching tickets:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading) return <p className="p-6 text-lg">Loading reports...</p>;

  // ✅ Basic stats
  const totalTickets = tickets.length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;
  const pendingTickets = totalTickets - resolvedTickets;

  // ✅ Chart Data for each month (Total, Resolved, Pending)
  const monthlyStats = {};

  tickets.forEach((t) => {
    const month = new Date(t.createdAt).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyStats[month]) {
      monthlyStats[month] = { month, total: 0, resolved: 0, pending: 0 };
    }

    monthlyStats[month].total += 1;
    if (t.status === "Resolved") monthlyStats[month].resolved += 1;
    else monthlyStats[month].pending += 1;
  });

  const chartData = Object.values(monthlyStats);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Reports Dashboard
      </h1>

      {/* ✅ Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-blue-100 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Total Tickets</h2>
          <p className="text-3xl font-bold text-blue-800">{totalTickets}</p>
        </div>
        <div className="bg-green-100 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Resolved</h2>
          <p className="text-3xl font-bold text-green-800">{resolvedTickets}</p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Pending</h2>
          <p className="text-3xl font-bold text-yellow-800">{pendingTickets}</p>
        </div>
      </div>

      {/* ✅ Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Tickets Overview (Monthly)
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />

            {/* 🔵 Total Tickets Line */}
            <Line
              type="monotone"
              dataKey="total"
              stroke="#3b82f6"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Total Tickets"
            />

            {/* 🟢 Resolved Tickets Line */}
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#10b981"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Resolved"
            />

            {/* 🟡 Pending Tickets Line */}
            <Line
              type="monotone"
              dataKey="pending"
              stroke="#facc15"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Pending"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
