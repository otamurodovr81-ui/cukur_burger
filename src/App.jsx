import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/website/layout/MainLayout";


import About from "./pages/website/About";
import Home from "./pages/website/Home";
import Menu from "./pages/website/Menu";
import Contact from "./pages/website/Contact";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;