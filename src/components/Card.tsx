import { useNavigate } from "react-router-dom";
import type { GameData } from "../api/gameApi";
import "./Card.css";

type CardProps = {
  data: GameData;
};

const Card: React.FC<CardProps> = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div className="card" onClick={() => navigate(`/detail/${data.id}`)}>
      <img
        src={data.thumbnail}
        alt={data.title}
        className="card-image"
        loading="lazy" 
      />
      <div className="card-content">
        <h3 className="card-title">{data.title}</h3>
        <p className="card-category">{data.category}</p>
        <span className="card-rating">  
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="gold" viewBox="0 0 24 24">
              <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z"/>
          </svg>
          {data.rating}
        </span>
      </div>
    </div>
  );
};

export default Card;