import React from "react";

const Item = ({ product }) => {
  console.log(Item)
  return (
    <div className="item-container">
      <img className="image" width={"55%"} height={"45%"} src={product.image} />
      <h4>{product.title}</h4>
      <p>{product.description.slice(0, 40)} ...</p>
      <h3>Price:{product.price}</h3>
      <button className="btn">Add to Cart</button>
    </div>
  );
};

export default Item;
