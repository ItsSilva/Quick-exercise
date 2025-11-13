import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useSetCommentsApiQuery } from "../services/commentsFetch";
import type { RootState } from "../redux/store";
import { useEffect } from "react";
import { setDigimon, addDigimon } from "../redux/slices/commentsSlice";
// import { toggleFavorite } from "../redux/slices/commentsSlice";


const Field = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const { data, isLoading, error } = useSetCommentsApiQuery(25);
  console.log(data);
  
  const comments = useSelector((state: RootState) => state.comments.comments);


    useEffect(() => {
    if (data && comments.length === 0) {
      dispatch(setDigimon(data.content));
    }
  }, [data, comments.length, dispatch]);

  const handleAddDigimon = (id: string) => {
    const digimonToAdd = comments.find((comment) => comment.id === id);
    if (digimonToAdd) {
      dispatch(addDigimon(digimonToAdd));
    }
    console.log(digimonToAdd);
    
  };

  const handleDexNavigate = () => {
    navigate("/dex");
  }

  return (
    <section>
      <h1>DEX</h1>
      <button onClick={handleDexNavigate}>Go to your favorite Digimos!</button>
      

      {isLoading && comments.length === 0 ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error!</p>
      ) : comments.length > 0 ? (
        <section>
          {comments.map((comment) => (
            <div key={comment.id}>
              <h1>{comment.name}</h1>
              <img src={comment.image} alt={comment.name} />
              <button onClick={() => handleAddDigimon(comment.id)}>Add to Dex!</button>
              {/* <button onClick={() => handleToggleFavorite(comment.id)}>Favorite Comments</button> */}

            </div>
          ))}
        </section>
      ) : (
        <p>No movies available</p>
      )}
    </section>
  );
};
export default Field;
