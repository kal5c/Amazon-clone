import React, { useContext } from "react";
import classes from "./Cart.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/Product/ProductCard";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";

function Cart() {
  const [{ basket }] = useContext(DataContext);

  // Calculate subtotal
  const total = basket.reduce((amount, item) => {
    return amount + item.price * (item.amount || 1);
  }, 0);

  // Calculate total quantity
  const totalItems = basket.reduce((amount, item) => {
    return amount + (item.amount || 1);
  }, 0);

  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.cart_container}>
          <h2>Shopping Cart</h2>
          <h3>Your items</h3>
          <hr />

          {basket.length === 0 ? (
            <div className={classes.empty_cart}>
              <p>Your shopping basket is empty.</p>
              <Link to="/">Continue shopping</Link>
            </div>
          ) : (
            basket.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                renderDesc={true}
                renderAdd={false}
                renderCartControls={true}
                flex={true}
              />
            ))
          )}
        </div>

        {basket.length > 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({totalItems} items)</p>
              <CurrencyFormat amount={total} />
            </div>

            <span>
              <input type="checkbox" id="gift" />
              <label htmlFor="gift">This order contains a gift</label>
            </span>

            <Link to="/payment">Continue to checkout</Link>
          </div>
        )}
      </section>
    </LayOut>
  );
}

export default Cart;
