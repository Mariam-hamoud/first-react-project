import { FaStar,FaBookOpen ,FaChevronRight  } from "react-icons/fa";
import { IoMdAlarm } from "react-icons/io";
import { Link } from "react-router-dom";




export default function Course({img,department,title,rating,description,sale,discout,duration,lessons,price}){
    return(
        <div className="course">
            <span className="sale">Sale</span>
            <img src={img} alt={title} />
            <div className="content">
                <div className="course-field">
                    <p className="department">{department}</p>
                    <p className="rating">
                        <FaStar />
                        {rating}</p>
                </div>

                <h3>{title}</h3>
                <p className="description">{description}</p>
                <p className="sales">{sale} Sales</p>
                <p className="price">
                    <del>{price}</del>
                    <span className="text-secondary">{discout}</span>
                </p>
                <div className="course-info">
                    <p><IoMdAlarm /> {duration}</p>
                    <p><FaBookOpen /> {lessons}</p>
                </div>

                <Link href="#" className="btn-learn" > Learn More <FaChevronRight /> </Link>

            </div>
        </div>
    )
}