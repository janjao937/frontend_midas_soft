import { useState, useEffect } from "react";
import { useGameStore } from "../store/gameStore";
import Card from "../components/Card";
import "./HomePage.css";
import Loading from "../components/Loading";
import Search from "../components/Search";

const HomePage = () => {
  const {
    gameData,
    currentPage,
    totalPage,
    loading,
    error,
    fetchProductsByPage,
    fetchSearchProduct,
  } = useGameStore();

  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetchProductsByPage(1);
  }, [fetchProductsByPage]);

  const handleSearch = () => {
    if (keyword.trim()) {
      fetchSearchProduct(keyword, 1); 
    }
  };

  const handleClear = () => {
    setKeyword("");              
    fetchProductsByPage(1);     
  };

  if (loading) return <Loading />;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="home">
      <Search keyword={keyword} setKeyword={setKeyword} handleSearch={handleSearch} handleClear={handleClear} />
      <div className="home-grid">
        {gameData.length !== 0 ? gameData.map((game) => (
          <Card key={game.id} data={game} />
        )): <p>Not found.</p>}
      </div>

      <div className="home-pagination">
        {Array.from({ length: totalPage }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            className={page === currentPage ? "active" : ""}
            onClick={() => {
              if (keyword.trim()) {
                fetchSearchProduct(keyword, page); //search pagination
              } else {
                fetchProductsByPage(page); //pagination
              }
            }}>
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomePage;