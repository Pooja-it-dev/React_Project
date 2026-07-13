import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import "./Navbar.css";

const links = [{ label: "Women", path: "/women" }, { label: "Men", path: "/men" }, { label: "Kids", path: "/kids" }, { label: "New arrivals", path: "/new-arrivals" }, { label: "Offers", path: "/offers" }, { label: "Footwear & accessories", path: "/footwear-accessories" }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <nav className="category-nav"><div className="container-xxl nav-inner"><button type="button" className="nav-toggle d-lg-none" onClick={() => setOpen(!open)} aria-label="Toggle navigation"><FontAwesomeIcon icon={open ? faXmark : faBars}/></button><div className={`nav-links ${open ? "open" : ""}`}>{links.map((link) => <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link to="/offers" className="sale-link">SALE</Link></div></div></nav>;
}
