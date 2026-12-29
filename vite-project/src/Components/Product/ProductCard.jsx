import React, { useContext } from "react";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import classes from "./Product.module.css";
import { Link } from "react-router-dom";
import { DataContext } from "../DataProvider/DataProvider";
import { Type } from "../../Utility/action.type";

function ProductCard({
  product,
  flex,
  renderDesc,
  renderAdd,
  renderCartControls,
}) {
  const { title, image, price, rating, id, description, amount } = product;

  const [, dispatch] = useContext(DataContext);

  // Add product to basket
  const addToCart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: product,
    });
  };

  // Decrease product quantity
  const decrease = () => {
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id,
    });
  };

  return (
    <div
      className={`${classes.card_container} ${
        flex ? classes.product_flexed : ""
      }`}
    >
      <Link to={`/products/${id}`}>
        <img src={image} alt={title} />
      </Link>

      <div>
        <h3>{title}</h3>

        {renderDesc && <div className={classes.description}>{description}</div>}

        <div className={classes.rating}>
          <Rating value={rating?.rate || 0} precision={0.1} readOnly />
          <small>{rating?.count}</small>
        </div>

        <div>
          <CurrencyFormat amount={price} />
        </div>

        {renderAdd && (
          <button className={classes.button} onClick={addToCart}>
            Add to Cart
          </button>
        )}

        {renderCartControls && (
          <div className={classes.cart_controls}>
            <button onClick={decrease}>−</button>
            <span>{amount || 1}</span>
            <button onClick={addToCart}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
