import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { WalletContextProvider } from './components/WalletProvider';
import Home from "./pages/Home";
import { AboutFAQ } from "./pages/AboutFAQ";
import { TokenomicsDocs } from "./pages/TokenomicsDocs";
import { UtilityRoadmap } from "./pages/UtilityRoadmap";
import Community from "./pages/Community";
import AiLab from "./pages/AiLab";
import { setupSmoothScrolling } from './utils/scroll';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    setupSmoothScrolling();
  }, []);

  return (
    <HelmetProvider>
      <WalletContextProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutFAQ />} />
          <Route path="/tokenomics" element={<TokenomicsDocs />} />
          <Route path="/utility" element={<UtilityRoadmap />} />
          <Route path="/community" element={<Community />} />
          <Route path="/ai" element={<AiLab />} />
        </Routes>
      </WalletContextProvider>
    </HelmetProvider>
  );
}