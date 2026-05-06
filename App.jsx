import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddRequest from "./pages/AddRequest";
import ViewRequests from "./pages/ViewRequests";
import SearchRequest from "./pages/SearchRequest";
import PriorityView from "./pages/PriorityView";
import HeapView from "./pages/HeapView";
import "./index.css";

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddRequest />} />
            <Route path="/view" element={<ViewRequests />} />
            <Route path="/search" element={<SearchRequest />} />
            <Route path="/priority" element={<PriorityView />} />
            <Route path="/heap" element={<HeapView />} />
          </Routes>
              <footer className="footer">
            © 2026 Disaster Relief Distribution System
          </footer>
        </main>
      </div>
    </Router>
  );
}

export default App;