import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router";

const Dex = () => {
      const navigate = useNavigate()

    const favorites = useSelector((state: RootState) => state.comments.favorites);

    console.log(favorites);
    const handleNavigate = () => {    
      navigate("/");
    }

    return (
        <section>
            <button onClick={handleNavigate}>Go back to Field</button>
            {favorites.length === 0 ? (
                <p>No favorite Digimon added yet!</p>
            ) : ( 
                <section>
                    {favorites.map((favorite) => (
                        <div key={favorite.id}>
                            <h1>{favorite.name}</h1>
                            <img src={favorite.image} alt={favorite.name} />
                        </div>
                    ))}
                </section>
            )}
        </section>
    );
};

export default Dex;