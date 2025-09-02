import React, { useEffect, useState, useRef } from 'react';
import './style/Product.css';
import products from './DataArray/ProductArray';
import './style/All.css';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useDispatch, useSelector } from 'react-redux';
import { updateCategory } from '../features/category/categorySlice';

let id;

const Product = () => {
  const dispatch = useDispatch();
  const currentCategory = useSelector((state) => state.category.value); 
  const [categoryProducts, setCategoryProducts] = useState([]);
  
  // Create a reference to the product section to scroll to it
  const productSectionRef = useRef(null);

  // Extract unique categories from the products array
  const categories = Array.from(new Set(products.map((product) => product.pro_category)));

  const showProductDetails = (product) => {
    id = product.pro_id;
    console.log(`Click On ${product.pro_id}`);
  };

  useEffect(() => {
    AOS.init();

    // Function to fetch products of the current category
    const fetchProductsByCategory = () => {
      const filteredProducts = products.filter(
        (product) => product.pro_category === currentCategory
      );
      console.log('Filtered Products: ', filteredProducts);
      setCategoryProducts(filteredProducts);
      
      // Scroll to product section after fetching products
      if (productSectionRef.current) {
        productSectionRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    };

    // Fetch products when the category changes
    fetchProductsByCategory();
  }, [currentCategory]);

  return (
    <div className="proSection py-2 px-2" ref={productSectionRef}>
      <div className="topDeals d-flex align-items-center justify-content-between mb-4">
        <h2 className="px-3 my-3 mx-0">Today's Best Deals</h2>
        <select
          className="form-select"
          style={{ 'width': '25%' }}
          value={currentCategory}
          onChange={(e) => dispatch(updateCategory(e.target.value))} 
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="row px-4 pb-3">
        {categoryProducts.length > 0 ? (
          categoryProducts.map((product, key) => {
            const link = product.pro_image;
            const rating = Array.from({ length: product.Rating }, () => '⭐');

            return (
              <div
                data-aos="flip-left"
                className="proCard col-lg-3 col-4 card ubuntu-regular"
                onClick={() => showProductDetails(product)}
                key={product.pro_id}
              >
                <Link className="black" to={`/productdetails/${product.pro_id}`}>
                  <img className="proImg card-img-top" src={link} alt="" />
                  <div className="card-body">
                    <p className="proTitle my-2 card-title">{product.pro_name}</p>
                    <p className="proDesc card-text mb-2">{product.pro_desc}</p>
                    <div>{rating}</div>
                    <div className="proPrice card-text my-2"><b>${product.pro_price}</b></div>
                  </div>
                </Link>
              </div>
            );
          })
        ) : (
          <p>No products available in this category</p>
        )}
      </div>
    </div>
  );
};

export { id };
export default Product;
