const MovieCard = ({
  movie: {
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
  },
}) => {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300">

      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
        className="w-full h-[400px] object-cover"
      />

      <div className="p-4">

        <h3 className="text-white text-lg font-bold truncate">
          {title}
        </h3>

        <div className="grid grid-cols-3 items-center mt-4 text-sm text-gray-300">

          <div className="flex items-center gap-1">
            <img
              src="/star.svg"
              alt="star"
              className="w-4 h-4"
            />
            <span>
              {vote_average
                ? vote_average.toFixed(1)
                : "N/A"}
            </span>
          </div>

          <p className="text-center uppercase">
            {original_language}
          </p>

          <p className="text-right">
            {release_date
              ? release_date.split("-")[0]
              : "N/A"}
          </p>

        </div>
      </div>
    </div>
  );
};

export default MovieCard;