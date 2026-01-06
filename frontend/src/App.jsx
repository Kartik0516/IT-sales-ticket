// App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import TicketTable from "./components/TicketTable";
import Reports from "./pages/Reports";
import AiAgent from "./pages/AiAgent";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <Router>
      <div className="flex h-screen bg-background">
        <Routes>
          <Route
            path="/*"
            element={
              <>
                <Sidebar
                  open={sidebarOpen}
                  setOpen={setSidebarOpen}
                  setActivePage={setActivePage}
                />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

                  {/* Conditional Page Rendering */}
                  <main className="flex-1 overflow-auto p-6">
                    {activePage === "dashboard" && <Dashboard />}
                    {activePage === "tickets" && <TicketTable />}
                    {activePage === "reports" && <Reports />}
                    {activePage === "ai-agent" && <AiAgent />}
                    {activePage === "users" && (
                      <div className="text-foreground text-xl">Users Page</div>
                    )}
                    {activePage === "settings" && (
                      <div className="text-foreground text-xl">
                        Settings Page
                      </div>
                    )}
                  </main>
                </div>
              </>
            }
          />

          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
