// src/App.jsx

import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar/>
      <main className="flex-grow">
        <Home/>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
