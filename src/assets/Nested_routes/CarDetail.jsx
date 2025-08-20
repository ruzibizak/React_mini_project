import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function CarDetail() {
    const [post, setpost] = useState(null);
    const{id} = useParams();
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.json())
    .then(data =>{
        console.log(data);
        setpost(data);

    });
 
    },[id]);

    


if (!post) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4">
      <Link to="/cars" className="text-blue-500 underline mb-4 inline-block">
        Back
      </Link>
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-700">{post.body}</p>
    </div>
  );
}



export default CarDetail