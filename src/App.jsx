import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Books from "./Pages/Books";
import AddBook from "./Pages/AddBook";
import Contact from "./Pages/Contact";

import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
