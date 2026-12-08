import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GuestBook from "./pages/GuestBook";
import ShowCase from "./pages/ShowCase";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/guestbook" element={<GuestBook />} />
        <Route path="/showcase" element={<ShowCase />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;