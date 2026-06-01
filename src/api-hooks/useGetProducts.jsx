import axios from "axios";
import { useEffect, useState } from "react";

const apiUrl = "https://fakestoreapi.com/products";

const useGetProducts = () => {
  const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  
    const getData = async (apiUrl) => {
      setLoading(true);
      try {
        const products = await axios.get(apiUrl);
        setProducts(products.data);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      
      getData(apiUrl);
    }, []);

    return {products, loading, error}
}

export default useGetProducts