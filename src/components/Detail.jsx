import React from "react";
import { useParams } from "react-router-dom";

const Detail = () => {
  // useParams() --> {id: user1000 } --> users/user1000
  const params = useParams();
  console.log(params.id);

  return (
    <div>
      <h1>this is detail user 👨‍💼 for user with id: {params.id}</h1>
    </div>
  );
};

export default Detail;
