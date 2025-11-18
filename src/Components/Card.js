export default function Card({title,img,description,color,bgColor}){
    return(
        <div className="card">
            <span className="icon" style={{color:color , background:bgColor}}>{img}</span>
            <h1>{title}</h1>
            <span className="line"></span>
            <p>{description}</p>
        </div>
    )
}