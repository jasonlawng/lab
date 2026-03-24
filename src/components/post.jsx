import { useState } from "react";


export const Post = ({ username, caption, image }) => {

    const [likes, setLikes] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    // let isLiked = false;

    const likedOrDislike = () => {

        if (isLiked === false) {
            setLikes(prevCount => prevCount + 1);
        }
        else {
            setLikes(prevCount => prevCount - 1);

        }

        setIsLiked(isLiked => !isLiked)
    }

    return (

    <div class= "top">

        <p>{username}</p>

        <div className= "post">
    
            <img src={image} width="400px" height="200px" alt=""/>
        
        </div>

        <div className= "words">

            <p>{caption}</p>

        </div>

        <div style= {{backgroundColor: "white"}}className= "interactons">

            <button onClick={likedOrDislike}>likes: {likes} </button>
            <button>comment</button>
            <button>share</button>

        </div>

    </div>

);

}







