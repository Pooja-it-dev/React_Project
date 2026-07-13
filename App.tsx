import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import { CartProvider } from "./context/CartContext";

export default function App() {
    return <CartProvider><BrowserRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/women" element={<CategoryPage title="Women's fashion" />} />
                <Route path="/men" element={<CategoryPage title="Men's fashion" />} />
                <Route path="/kids" element={<CategoryPage title="Kids' fashion" />} />
                <Route path="/new-arrivals" element={<CategoryPage title="New arrivals" />} />
                <Route path="/offers" element={<CategoryPage title="Offers" />} />
                <Route path="/footwear-accessories" element={<CategoryPage title="Footwear & accessories" />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
            </Route>
        </Routes>
    </BrowserRouter></CartProvider>;
}
