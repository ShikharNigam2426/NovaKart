import React, { useRef } from 'react';
import './style/Navbar.css';
import './style/Fonts.css';
import { IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { LogOut } from '../features/usersLogin/userLoginSlice'; // Import your LogOut action
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { updateCategory } from '../features/category/categorySlice';

const Navbar = () => {
  const loginSelector = useSelector((state) => state.logger.value); // Adjust this based on your actual state structure
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Create a ref for the product section
  const productSectionRef = useRef(null);

  const handleLogout = () => {
    dispatch(LogOut());
    navigate('/');
  };

  // Handle category click
  const handleCategoryClick = (category) => {
    dispatch(updateCategory(category));
    // Scroll to product section smoothly when category is clicked
    if (productSectionRef.current) {
      productSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className='Navbar d-flex flex-column justify-content-between bg-primary pb-3'>
      <div className="top py-2">
        <Link to='/'>
          <h1 className='jersey-20-regular link'>NovaKart</h1>
        </Link>
      </div>

      <hr className='mt-1' />

      <div className="bottom d-flex justify-content-around">
        <div className="category ubuntu-regular">
          <b className='pointer tabColor' onClick={() => handleCategoryClick('Electronics')}>Electronics</b>
          <b className='pointer tabColor' onClick={() => handleCategoryClick('Clothing')}>Clothing</b>
          <b className='pointer tabColor' onClick={() => handleCategoryClick('Books')}>Books</b>
          <b className='pointer tabColor' onClick={() => handleCategoryClick('Toys & Games')}>Toys & Games</b>
          <b className='pointer tabColor' onClick={() => handleCategoryClick('Sports')}>Sports</b>
        </div>

        <div className="loginButton d-flex flex-row align-items-center">
          <div className="CartIcon px-3">
            <Link to='/checkout'>
              <IconButton component="a" href="">
                <ShoppingCartIcon />
              </IconButton>
            </Link>
          </div>

          {(loginSelector !== -1) ? (
            <>
              <AccountCircleIcon />
              <button className='btn btn-danger mx-2' onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to='/signup'>
              <button className='btn btn-success'>Sign Up</button>
            </Link>
          )}
        </div>
      </div>

      {/* Reference for product section */}
      <div ref={productSectionRef}></div>
    </div>
  );
};

export default Navbar;
