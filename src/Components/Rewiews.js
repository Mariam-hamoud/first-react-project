import { ratingData } from "../data";
import Review from "./Review";
import SectionHeader from "./SectionHeader";

export default function Reviews(){
    return(
        <section id="reviews">
            <div className="container" >
                <SectionHeader 
                            title={"Each and every client is important"}
                            description={"Discover what our student are saying in tha reviews section!. real feedback from learning who have experienced and benefited from our courses. "}
                />

                <div className="ratings">
                    {ratingData.map((rating) =>{
                        const{id,img,description,name,job}=rating
                        return <Review key={id} description={description} img={img} name={name} job={job} />
                    })}
                </div>
            </div>
        </section>
    )
}