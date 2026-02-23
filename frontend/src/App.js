import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

// Pages
import HomePage from "@/pages/HomePage";
import MenPage from "@/pages/MenPage";
import WomenPage from "@/pages/WomenPage";
import DesignPage from "@/pages/DesignPage";
import PairingPage from "@/pages/PairingPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Homepage */}
          <Route path="/" element={<HomePage />} />
          
          {/* Men's Section */}
          <Route path="/men" element={<MenPage />} />
          <Route path="/men/:category" element={<MenPage />} />
          <Route path="/men/:category/:subcategory" element={<MenPage />} />
          
          {/* Women's Section */}
          <Route path="/women" element={<WomenPage />} />
          <Route path="/women/:category" element={<WomenPage />} />
          
          {/* Design Your Own */}
          <Route path="/design" element={<DesignPage />} />
          
          {/* Pairing */}
          <Route path="/pairing" element={<PairingPage />} />
        </Routes>
      </BrowserRouter>
      
      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#121A2A',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#EDEDED',
          },
        }}
      />
    </div>
  );
}

export default App;
