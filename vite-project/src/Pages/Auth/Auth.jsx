import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ClipLoader } from "react-spinners";

import classes from "./SignUp.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { auth } from "../../Utility/firebase";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Handle user sign in
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);

      // Go back to the page the user wanted
      navigate(location.state?.redirect || "/");
    } catch (error) {
      console.error(error);

      if (error.code === "auth/invalid-credential") {
        setError("Incorrect email or password.");
      } else if (error.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayOut>
      <main className={classes.authPage}>
        <Link to="/" className={classes.logo}>
          amazon
          <span className={classes.logoSmile}></span>
        </Link>

        <section className={classes.authContainer}>
          <h1>Sign In</h1>

          {location.state?.msg && (
            <p className={classes.errorMessage}>{location.state.msg}</p>
          )}

          <form onSubmit={handleSubmit}>
            <div className={classes.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                id="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            <div className={classes.formGroup}>
              <label htmlFor="password">Password</label>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                id="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p className={classes.errorMessage}>{error}</p>}

            <button
              type="submit"
              className={classes.signInButton}
              disabled={loading}
            >
              {loading ? <ClipLoader size={18} color="#111111" /> : "Sign In"}
            </button>
          </form>

          <p className={classes.terms}>
            By signing in, you agree to the AMAZON FAKE CLONE Conditions of Use
            & Sale. Please see our Privacy Notice and Cookies Notice.
          </p>

          <div className={classes.divider}>
            <span>New to Amazon?</span>
          </div>

          <Link to="/signup" className={classes.createAccountButton}>
            Create your Amazon account
          </Link>
        </section>
      </main>
    </LayOut>
  );
}

export default Auth;
