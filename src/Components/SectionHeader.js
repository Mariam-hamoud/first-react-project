export default function SectionHeader({title, description}){
    return(
        <div className="section-header">
            <span className="text-primary">Practic Advaic</span>
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    )
}