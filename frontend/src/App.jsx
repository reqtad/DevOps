import { useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import NewsList from "./pages/NewsList";
import NewsDetail from "./pages/NewsDetail";
import Admin from "./pages/Admin";
import { usePages, SchoolContext } from "./services/data";

export default function App() {
  const { pathname } = useLocation();
  const school = usePages();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("entered");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px 30px" },
    );
    const observe = () => {
      for (const node of document.querySelectorAll("[data-reveal]:not(.entered)"))
        observer.observe(node);
    };
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(document.querySelector("main"), { childList: true, subtree: true });
    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, [pathname]);
  return (
    <SchoolContext.Provider value={school}>
      <a className="skip" href="#main">
        Đến nội dung
      </a>
      <Navbar key={pathname} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="/tin-tuc" element={<NewsList />} />
          <Route path="/tin-tuc/:id" element={<NewsDetail key={pathname} />} />
          <Route path="/admin" element={<Admin />} />
          <Route
            path="*"
            element={
              <div className="wrap section">
                <h1>Không tìm thấy trang</h1>
                <Link className="inline" to="/">
                  Về trang chủ
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </SchoolContext.Provider>
  );
}
