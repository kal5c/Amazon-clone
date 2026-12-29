
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { ClipLoader } from "react-spinners";

import classes from "./SignUp.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { auth } from "../../Utility/firebase";

import { DataContext } from "../../Components/DataProvider/DataProvider";
import { Type } from "../../Utility/action.type.js";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [, dispatch] = useContext(DataContext);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    // Check passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Create Firebase account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Save user's actual name
      await updateProfile(userCredential.user, {
        displayName: name.trim(),
      });

      // Update shared application state
      dispatch({
        type: Type.SET_USER,
        user: userCredential.user,
      });

      // Go to homepage
      navigate("/");

    } catch (error) {
      console.error("Registration error:", error);

      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (error.code === "auth/weak-password") {
        setError("Password must be at least 6 characters.");
      } else if (error.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Unable to create account. Please try again.");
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
          <h1>Create Account</h1>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className={classes.formGroup}>
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>

            {/* Email */}
            <div className={classes.formGroup}>
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            {/* Password */}
            <div className={classes.formGroup}>
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>

            {/* Confirm password */}
            <div className={classes.formGroup}>
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
              />
            </div>

            {/* Error */}
            {error && (
              <p className={classes.errorMessage}>
                {error}
              </p>
            )}

            {/* Create account button */}
            <button
              type="submit"
              className={classes.signInButton}
              disabled={loading}
            >
              {loading ? (
                <ClipLoader size={18} color="#111111" />
              ) : (
                "Create Account"
              )}
            </button>

          </form>

          <p className={classes.terms}>
            By creating an account, you agree to our
            Conditions of Use and Privacy Notice.
          </p>

          <div className={classes.divider}>
            <span>Already have an account?</span>
          </div>

          <Link
            to="/auth"
            className={classes.createAccountButton}
          >
            Sign In
          </Link>

        </section>
      </main>
    </LayOut>
  );
}

export default SignUp;
