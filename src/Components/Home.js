import { Link } from "react-router-dom";
import { cardData } from "../data";
import Card from "./Card";

export default function Home(){
    return(
        <section id="home">
            <div className="container">
                <div className="home-header">
                    <span>join us</span>
                    <h1>Best Learning Opportunities</h1>
                    <p>We know how large object will act , but things on a small scale just do not act that way.</p>
                    <Link hraf="#" className="btn btn-red">Get Quote Now</Link>
                    <Link hraf="#" className="btn btn-transparent">Learn More</Link>
                </div>

                <div className="card-countainer">
                    {cardData.map(card =>{
                        const {title ,id ,bgColor ,color ,description,img} =card;
                        return <Card key={id} title={title} bgColor={bgColor} color={color} description={description} img={img} />
                    })}
                </div>
            </div>
        </section>
    )
}