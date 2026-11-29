import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import Blog from "./pages/Blog.jsx";
import Places from "./pages/Places.jsx";
import Account from "./pages/Account.jsx";
import About from "./pages/About.jsx";
import { useStore } from "./store.jsx";

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
function Private({ children }) {
  const { user } = useStore();
  return user ? children : <Navigate to="/connexion" replace />;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="hotels-restaurants" element={<Places mode="stay" />} />
          <Route path="sites" element={<Places mode="sites" />} />
          <Route path="a-propos" element={<About />} />
          <Route path="compte/*" element={<Private><Account /></Private>} />
          <Route path="connexion" element={<Auth mode="login" />} />
          <Route path="inscription" element={<Auth mode="signup" />} />
          <Route path="*" element={<p className="wrap empty">Page introuvable.</p>} />
        </Route>
      </Routes>
    </>
  );
}
