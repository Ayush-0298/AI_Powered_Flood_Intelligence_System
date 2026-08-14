import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import FloodMap from "./pages/FloodMap";
import ReportFlood from "./pages/ReportFlood";
import Assistant from "./pages/Assistant";
import SOS from "./pages/SOS";
import Shelters from "./pages/Shelters";
import AuthorityDashboard from "./pages/AuthorityDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<FloodMap />} />
          <Route path="/report" element={<ReportFlood />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/shelters" element={<Shelters />} />
          <Route
            path="/authority"
            element={<AuthorityDashboard />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;