import "./Search.css";

type SearchProps = {
  keyword: string;
  setKeyword: (keyword: string) => void;
  handleSearch: () => void;
  handleClear: () => void;
};

const Search: React.FC<SearchProps> = ({
  keyword,
  setKeyword,
  handleSearch,
  handleClear,
}) => {
  return (
    <div className="home-search">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search games..."
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleClear}>Clear</button>
    </div>
  );
};

export default Search;