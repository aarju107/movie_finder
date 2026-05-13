const MovieCard = ({movie : {title,vote_average,poster_path,original_language}}) => {
    return(
        <div className="movie-card">
            <img src={`https://image.tmdb.org/t/p/w500/${poster_path}`} alt={title} />

            <div className="mt-4">
                <h3>{title}</h3>


                <div className="content">
                    <img src = "star.png" alt="Rating" className="star" />
                    <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
                </div>
                <span>{original_language}</span>
                <p className="lang"> {original_language}</p>
            </div>

        </div>
    )
}
export default MovieCard