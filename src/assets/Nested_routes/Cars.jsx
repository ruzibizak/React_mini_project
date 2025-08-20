import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cars() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Cars (Posts)</h1>
      <div className="grid grid-cols-4 gap-4 bg-gray-100">
        {data.map((post) => (
          <Link
            to={`/cars/${post.id}`} 
            key={post.id}
            className="p-4 border rounded-lg shadow bg-white hover:shadow-lg transition block"
          >
            <h2 className="font-semibold text-lg mb-2">{post.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Cars;
