import React, { useEffect } from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";
import About from "./Component/About/About.jsx";
import Skill from "./Component/Skill/Skill.jsx";
import Message from "./Component/Message/Message.jsx";
import Footer from "./Component/Footer/Footer.jsx";
import Introduction from "./Component/Introduction/Introduction.jsx";
import Achievement from "./Component/Achievement/Achievement.jsx";
import Experience from "./Component/Experience/Experience.jsx";
import Project from "./Component/Project/Project";
import { BlogIndex, BlogPost } from "./Component/Blog/Blog";
import ScrollProgress from "./Component/ScrollProgress/ScrollProgress";
import scrollToSection from "./scrollToSection";

const PortfolioHome = () => {
  useEffect(() => {
    document.title = "Pradeepkumar | Backend Software Engineer";
  }, []);

  return (
    <>
      <Introduction />
      <main id="main-content">
        <About />
        <Skill />
        <Experience />
        <Project />
        <Achievement />
        <Message />
      </main>
      <Footer />
    </>
  );
};

const RouteScrollReset = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <HashRouter>
      <div className="App">
        <a
          className="skip-link"
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("main-content");
          }}
        >
          Skip to content
        </a>
        <ScrollProgress />
        <RouteScrollReset />
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
