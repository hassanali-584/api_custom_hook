import React from "react";
import Item from "./components/Item.jsx";
import useGetProducts from "./api-hooks/useGetProducts.jsx";

const App = () => {
  let {products, loading, error} = useGetProducts();  

  let view;

  if (loading) {
    view = <h1>Loading...</h1>;
  } else if (error) {
    view = <h1>{error.message}</h1>;
  } else if (!products.length) {
    view = <h2>No products available yet!</h2>
  } else {
    view = products.map((product) => (
      <Item key={product.id} product={product} />
    ))
  }

  return (
    <>
      <h1 className="heading">Total Products: {products.length}</h1>
      <div className="items-container">
        {view}
      </div>
    </>
  );
};

export default App;
