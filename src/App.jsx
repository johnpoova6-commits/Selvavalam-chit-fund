import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
// import Seo from "./components/Seo";

import Home from "./pages/Home";
import About from "./pages/About";
import Plans from "./pages/Plans";
import Mission from "./pages/Mission";
import Contact from "./pages/Contact";
import PlanDetail from "./pages/Plandetail";
import ScrollToTop from "./pages/Scrolltop";

import "./styles/global.css";
import Howitwork from "./pages/Howitwork";
import VideoFeedPack from "./pages/Videofeedpack";

function App() {
  return (
    <div className="app">
      <Navbar />
      {/* <Seo
        title="Home"
        description="Discover trusted chit fund plans, transparent savings, and flexible financial support with Selvavalam Chit Funds."
      /> */}
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/contact" element={<Contact />} />
            <Route path="/How-it-work" element={<Howitwork />} />
              <Route path="/Oursuccess" element={<VideoFeedPack />} />
          <Route
            path="/plan-details/:id"
            element={<PlanDetail />}
          />

        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;
