import './CoreConcepts.css'

//props
// We can name it anything instead of props
function CoreConcepts({image, title, description}){ //order dosen't matter
    return (
        <>
            <li>
                <img src={image} alt={title}/>
                <h3>{title}</h3>
                <p>{description}</p>
            </li>
        </>
    )
}

export default CoreConcepts;