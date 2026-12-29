import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { ClipLoader } from "react-spinners";
import { auth } from "../../Utility/firebase";

function ProtectedRoute({ children, msg, redirect }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  if (user === undefined) return <ClipLoader />;

  if (!user) {
    return <Navigate to="/auth" replace state={{ msg, redirect }} />;
  }

  return children;
}

export default ProtectedRoute;
