import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGameStore } from "../store/gameStore";
import Loading from "../components/Loading";
import type { GameDetail } from "../api/gameApi";
import "./DetailPage.css";

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchProductDetailById, loading } = useGameStore();
  const [data, setData] = useState<GameDetail>(null);

  useEffect(() => {
    if (id) {
      fetchProductDetailById(Number(id))
        .then((res) => setData(res ?? null))
        .catch((err) => {
          console.error("Error fetching detail:", err);
          setData(null);
        });
    }
  }, [id, fetchProductDetailById]);

  if (loading) return <Loading />;
  if (!data) return <p className="not-found">Game not found</p>;

  return (
    <div className="detail">
      <button className="back-btn" onClick={() => navigate("/")}>
        Back
      </button>

      <div className="detail-header">
        <img src={data.thumbnail} alt={data.title} className="detail-thumbnail" />
        <div className="detail-info">
          <h2>{data.title}</h2>
          <p className="detail-category">Category: {data.category}</p>
          <p className="detail-rating">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="gold" viewBox="0 0 24 24">
              <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z"/>
            </svg>
            {data.rating}
          </p>
          <p className="detail-release">Released: {data.releaseDate}</p>
        </div>
      </div>

      <div className="detail-description">
        <h3>Description</h3>
        <p>{data.description}</p>
      </div>

      {Array.isArray(data.features) && data.features.length > 0 && (
        <div className="detail-features">
          <h3>Features</h3>
          <ul>
            {data.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {Array.isArray(data.screenshot) && data.screenshot.length > 0 && (
        <div className="detail-screenshots">
          <h3>Screenshots</h3>
          <div className="screenshot-grid">
            {data.screenshot.map((src, i) => (
              <img key={i} src={src} alt={`${data.title} screenshot ${i + 1}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailPage;