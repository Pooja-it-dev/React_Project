import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen, faHeart, faLocationDot, faMagnifyingGlass, faShoppingBag, faStore, faTruckFast, faUser } from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

type HeaderProps = { bagCount: number; onSearch: (value: string) => void; onOpenSignIn: () => void };

export default function Header({ bagCount, onSearch, onOpenSignIn }: HeaderProps) {
  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); onSearch(new FormData(event.currentTarget).get("search") as string); };
  return <header className="site-header">
    <div className="service-strip d-none d-lg-block"><div className="container-xxl d-flex justify-content-between align-items-center"><div className="d-flex gap-4"><span><FontAwesomeIcon icon={faTruckFast} /> Free shipping on orders above Rs.999</span><span><FontAwesomeIcon icon={faStore} /> Shop online, return in-store</span><span><FontAwesomeIcon icon={faBoxOpen} /> Online gift cards</span></div><div className="d-flex gap-3"><span><FontAwesomeIcon icon={faLocationDot} /> Delivering to</span><span>Download our app</span><span>Store locator</span><span>Help</span></div></div></div>
    <div className="main-header"><div className="container-xxl d-flex align-items-center gap-3"><a href="#top" className="brand">maxx<span>i</span>e</a><form className="search-box flex-grow-1" onSubmit={submitSearch}><FontAwesomeIcon icon={faMagnifyingGlass}/><input name="search" placeholder="What are you looking for?" aria-label="Search"/><button aria-label="Search">Search</button></form><div className="header-actions"><button type="button" className="action-label" onClick={onOpenSignIn}><FontAwesomeIcon icon={faUser}/><span>Sign in</span></button><button type="button" className="action-label"><FontAwesomeIcon icon={faHeart}/><span>Favourites</span></button><button type="button" className="action-label bag-action"><FontAwesomeIcon icon={faShoppingBag}/>{bagCount > 0 && <b>{bagCount}</b>}<span>Basket</span></button></div></div></div>
  </header>;
}
