import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import AdminDashboard from "./pages/adminPage";
import ServicePage from "./pages/landingPage/servicePage";
import AiAssistant from "./components/AiAssistant";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/services" element={<ServicePage />} />
        </Routes>

        {/* Floating AI Chatbot Widget available globally except on admin page */}
        <Routes>
          <Route path="/" element={<AiAssistant />} />
          <Route path="/services" element={<AiAssistant />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
