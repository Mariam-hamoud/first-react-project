import { coursesData } from "../data";
import Course from "./Course";
import SectionHeader from "./SectionHeader";

export default function Courses(){
    return(
        <section id="courses" >
            <div className="container">
                <SectionHeader 
                    title="Make online education acessible"
                    description="Education is the most powerful tool to unlock potential, ignite curiosity ,
                                and shape a brighter future. At our platform, we believe in making learning accessible,
                                engaging ,and transformative, empowering student to achieve thier dreams and build the 
                                skills they need for success in an ever-changing world."
                />

                <div className="courses-container">
                    {coursesData.map((course,i) =>{console.log(course);
                    const {id,img,department,title,rating,description,sale,discout,duration,lessons,price}=course
                    return <Course key={id}
                                    department={department}
                                    description={description} 
                                    discout={discout}
                                    duration={duration}
                                    img={img}
                                    sale={sale}
                                    price={price}
                                    lessons={lessons}
                                    rating={rating}
                                    title={title} />}
                    )}
                </div>
            </div>
        </section>
    )
}