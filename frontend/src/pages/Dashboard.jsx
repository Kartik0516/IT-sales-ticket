import { useEffect, useState } from "react";
import axios from "axios";
import AnalyticsCard from "../components/AnalyticsCard";
import TicketTable from "../components/TicketTable";
import TicketModal from "../components/TicketModal";
import { Plus } from "lucide-react";

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch tickets with Authorization token
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("user"));
        const token = userData?.token;

        if (!token) {
          console.error("⚠️ No token found");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:5000/api/tickets", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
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

  if (loading) return <p className="p-6 text-lg">Loading dashboard...</p>;

  // ✅ Ticket stats
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(
    (t) => t.status === "Open" || t.status === "In Progress"
  ).length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;

  // ✅ Group tickets by month
  const monthlyData = {};
  tickets.forEach((t) => {
    const month = new Date(t.createdAt).getMonth(); // 0 = Jan
    monthlyData[month] = (monthlyData[month] || 0) + 1;
  });

  const currentMonth = new Date().getMonth();
  const thisMonthTickets = monthlyData[currentMonth] || 0;
  const lastMonthTickets = monthlyData[currentMonth - 1] || 0;

  // ✅ Helper: calculate realistic percentage change
  const calcChange = (current, last) => {
    if (last === 0 && current > 0) return "+100%";
    if (last === 0 && current === 0) return "0%";
    const change = ((current - last) / last) * 100;
    const fixed = change > 100 ? 100 : change < -100 ? -100 : change; // cap between -100 and 100
    return `${fixed > 0 ? "+" : ""}${fixed.toFixed(1)}%`;
  };

  // ✅ Separate category growths
  const totalChange = calcChange(thisMonthTickets, lastMonthTickets);
  const openChange = calcChange(openTickets, thisMonthTickets - openTickets);
  const resolvedChange = calcChange(
    resolvedTickets,
    thisMonthTickets - resolvedTickets
  );

  // ✅ Prepare analytics card data
  const analyticsData = [
    {
      title: "Total Tickets",
      value: totalTickets,
      change: `${totalChange} from last month`,
      icon: "📊",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Open Tickets",
      value: openTickets,
      change: `${openChange} from last month`,
      icon: "🟡",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      title: "Resolved",
      value: resolvedTickets,
      change: `${resolvedChange} from last month`,
      icon: "✅",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <main className="flex-1 overflow-auto bg-background">
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's your ticket overview.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add Ticket</span>
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {analyticsData.map((card, index) => (
            <AnalyticsCard key={index} {...card} />
          ))}
        </div>

        {/* Ticket Table */}
        <TicketTable />
      </div>

      {/* Modal */}
      {showModal && (
        <TicketModal open={showModal} onClose={() => setShowModal(false)} />
      )}
    </main>
  );
}
