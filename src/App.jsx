import About from "./Components/About";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Navbar from "./components/Navbar";
import TextChange from "./Components/TextChanges";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";


export default function App() {
  return (
    <div className="bg-[#171d32] h-auto w-full overflow-hidden">
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Contact/>
      <TextChange/>
      <Footer/>
    </div>
  );
};
