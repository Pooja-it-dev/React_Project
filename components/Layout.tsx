import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Footer from "../Footer";
import Header from "../Header";
import Navbar from "../Navbar";
import SignInModal from "../SignInModal";

export default function Layout() {
  const { itemCount } = useCart();
  const [signInOpen, setSignInOpen] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  return <div id="top">
    <Header bagCount={itemCount} onOpenSignIn={() => setSignInOpen(true)} onSearch={(value) => setSearchMessage(value ? `Showing picks for "${value}"` : "Try searching for dresses, shirts or sandals.")} />
    <Navbar />
    <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    {searchMessage && <div className="search-result"><span>{searchMessage}</span><button type="button" onClick={() => setSearchMessage("")}>x</button></div>}
    <Outlet />
    <Footer />
  </div>;
}
