const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search">
            <div>
                <input
                    type="text"
                    placeholder="Search for a movie..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
    )
}

export default Search