import { useState } from "react";
import { FaHeart,FaRegHeart } from "react-icons/fa";


const Sandbox = () => {
  const [count,setCount] = useState(0)
  const [isLiked,setIsLiked] = useState(false)

  const handleIncrease = () =>{
    setCount (count + 1);
  }
   const handleDecrease = () => {
     setCount(count - 1)
     if(count === 0 ){
      setCount(0)
     }
     return setCount;
   }
   const handleToggleLink = () => {
    setIsLiked(!isLiked)
   }
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-4">Count : {count}</h2>
      <button
        onClick={handleIncrease}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2 "
      >
        Increase
      </button>
      <button
        onClick={handleDecrease}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Decrease
      </button>
      <div>
        {isLiked ? (
          <button
            onClick={handleToggleLink}
            className="block mx-auto text-2xl text-red-500 mt-16"
            aria-label="like button"
          >
            <FaHeart />
          </button>
        ) : (
          <button
            onClick={handleToggleLink}
            className="block mx-auto text-2xl text-red-500 mt-16"
            aria-label="unlike button"
          >
            <FaRegHeart />
          </button>
        )}
      </div>
    </div>
  )
};
export default Sandbox;
