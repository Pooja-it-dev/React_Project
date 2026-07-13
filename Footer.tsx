import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeadset, faRotateLeft, faTruck } from "@fortawesome/free-solid-svg-icons";
import "./Footer.css";
export default function Footer() {
    return (
    <footer>
        <div className="container-xxl">
            <div className="perks row g-3">
                <div className="col-md-4">
                    <FontAwesomeIcon icon={faTruck} />
                    <div>
                        <b>Free delivery</b>
                        <span>On orders above Rs.999</span>
                    </div>
                </div>
                <div className="col-md-4">
                    <FontAwesomeIcon icon={faRotateLeft} />
                    <div>
                        <b>Easy returns</b>
                        <span>Shop online, return in-store</span>
                    </div>
                </div>
                <div className="col-md-4">
                    <FontAwesomeIcon icon={faHeadset} />
                    <div>
                        <b>We're here to help</b>
                        <span>Support, whenever you need it</span>
                    </div>
                </div>
            </div>
            <div className="footer-main row">
                <div className="col-md-4">
                    <a href="#top" className="brand">maxx<span>i</span>e</a>
                    <p>Fashion made easy. Discover everyday styles for women, men and kids.</p>
                </div>
                <div className="col-6 col-md-2">
                    <b>SHOP</b>
                    <a href="#women">Women</a>
                    <a href="#men">Men</a>
                    <a href="#kids">Kids</a>
                    <a href="#new">New arrivals</a>
                </div>
                <div className="col-6 col-md-2">
                    <b>HELP</b>
                    <a href="#top">Track order</a>
                    <a href="#top">Returns</a>
                    <a href="#top">Contact us</a>
                    <a href="#top">FAQs</a>
                </div>
                <div className="col-md-4">
                    <b>GET THE LATEST</b>
                    <p>New drops and great offers, straight to your inbox.</p>
                    <div className="newsletter">
                        <input placeholder="Your email address" />
                        <button type="button">JOIN</button>
                    </div>
                </div>
            </div>
            <div className="copyright">
                Copyright 2026 Maxxie - A frontend learning project.
            </div>
        </div>
    </footer>
    );
}
