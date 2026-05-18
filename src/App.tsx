import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import LoadingScreen from "./components/LoadingScreen";
import ScrollToTop from "./components/ScrollToTop";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Menu from "./pages/Menu";

const loadingDurationMs = import.meta.env.MODE === "test" ? 40 : 1350;

export default function App() {
  const location = useLocation();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered) {
      return undefined;
    }

    const timer = window.setTimeout(() => setHasEntered(true), loadingDurationMs);
    return () => window.clearTimeout(timer);
  }, [hasEntered]);

  if (!hasEntered) {
    return (
      <AnimatePresence mode="wait">
        <LoadingScreen />
      </AnimatePresence>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Layout>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </>
  );
}
