
import React, { useContext } from "react";
import classes from "./Header.module.css";
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";

import LowerHeader from "./LowerHeader";
import { SlLocationPin } from "react-icons/sl";
import { BsSearch } from "react-icons/bs";
import { BiCart } from "react-icons/bi";

import { DataContext } from "../DataProvider/DataProvider";
import { auth } from "../../Utility/firebase";

const Header = () => {
  const [{ basket, user }] = useContext(DataContext);

  // Calculate total basket quantity
  const totalItem = basket?.reduce(
    (amount, item) => amount + (item.amount || 1),
    0
  );

  // Get the user's actual name
  const getUserName = () => {
    if (user?.displayName) {
      return user.displayName;
    }

    // Fallback for older accounts without a saved name
    if (user?.email) {
      return user.email
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }

    return "Customer";
  };

  // Sign out functionality
  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <section className={classes.fixed}>
      <section>
        <div className={classes.header_container}>

          {/* Logo and delivery */}
          <div className={classes.logo_container}>
            <Link to="/">
              <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG25.png"
                alt="amazon logo"
              />
            </Link>

            <div className={classes.delivery}>
              <span>
                <SlLocationPin />
              </span>

              <div>
                <p>Deliver to</p>
                <span>Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className={classes.search}>
            <select name="category" id="category">
              <option value="">All</option>
            </select>

            <input
              type="text"
              placeholder="Search product"
            />

            <BsSearch />
          </div>

          {/* Right side */}
          <div className={classes.order_container}>

            {/* Language */}
            <div className={classes.language}>
              <img
                src="https://flagcdn.com/w40/us.png"
                alt="US flag"
              />

              <select name="language" id="language">
                <option value="en">EN</option>
              </select>
            </div>

            {/* Account section */}
     {user ? (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "4px",
    }}
  >
    <Link to="/orders">
      <p>Hello, {getUserName()}</p>
    </Link>

    <button
      type="button"
      onClick={handleSignOut}
      style={{
        background: "transparent",
        border: "none",
        padding: 0,
        color: "inherit",
        fontSize: "12px",
        cursor: "pointer",
      }}
    >
      Sign Out
    </button>
  </div>
)  : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "4px",
                }}
              >
                <Link to="/auth">
                  <p>Sign In</p>
                  <span>Account &amp; Lists</span>
                </Link>

                <Link
                  to="/signup"
                  style={{
                    fontSize: "12px",
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  Create Account
                </Link>
              </div>
            )}

            {/* Orders */}
            <Link to="/orders">
              <p>Returns</p>
              <span>&amp; Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className={classes.cart}>
              <BiCart size={35} />
              <span>{totalItem}</span>
            </Link>

          </div>
        </div>
      </section>

      <LowerHeader />
    </section>
  );
};

export default Header;
