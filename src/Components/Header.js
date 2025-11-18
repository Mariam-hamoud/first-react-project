import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Header(){
    return(
        <header id="header">
            <nav className="navbar">
                <Link href="#" className="logo" >
                    EduBridge
                </Link>
                <ul>
                    <li>
                        <Link href="#">Home</Link>
                    </li>
                    <li>
                        <Link href="#">Product</Link>
                    </li>
                    <li>
                        <Link href="#">Pricing</Link>
                    </li>
                    <li>
                        <Link href="#">contact</Link>
                    </li>
                </ul>

                <div className="account" >
                    <Link href="#" >Login</Link>
                    
                    <Link href="#" className="btn-join" >
                        join Us
                        
                        <FaArrowRight />
                    </Link>
                </div>
            </nav>
        </header>
    )
}