import { Link } from "react-router-dom";
import { FaFacebook,FaInstagram,FaTwitter } from "react-icons/fa";


export default function Footer(){
    return(
        <footer id="footer">
            <div className="container">
                <div className="footer-row">
                    <div className="col">
                        <h2>Get In Touch</h2>
                        <p> Lorem ipsum dolor sit amet.</p>
                        <div className="social">
                            <Link href="#"> <FaFacebook /> </Link>
                            <Link href="#"> <FaInstagram /> </Link>
                            <Link href="#"> <FaTwitter /> </Link>
                        </div>
                    </div>

                    <div className="col">
                        <h2> company info </h2>
                        <ul>
                            <li>
                                <Link href="#" >About Us</Link>
                            </li>

                            <li>
                                <Link href="#" >Carrier</Link>
                            </li>

                            <li>
                                <Link href="#" >We are hirting</Link>
                            </li>

                            <li>
                                <Link href="#" >Blog</Link>
                            </li>
                        </ul>
                    </div>

                    <div className="col">
                        <h2> Feature </h2>
                        <ul>
                            <li> Business Marketing</li>
                            <li> User Analytic</li>
                            <li> Live Chat</li>
                            <li>Unlimited Support</li>
                        </ul>
                    </div>

                    <div className="col">
                        <h2>Resources</h2>

                        <ul>
                            <li>IOS &amp; Android </li>
                            <li> watch a demo</li>
                            <li>Customers</li>
                            <li> API </li>
                        </ul>
                    </div>
                </div>

                <div className="copyRight">
                    <p>&copy; 2025 | All right reserved made by {"  "}
                        <Link href="#" target="_blank">
                            <strong className="text-primary">Mariam Hamoud</strong>
                        </Link>
                    </p>
                </div>
            </div>
        </footer>
    )
}