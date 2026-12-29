
import React, { useContext, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";

import Routing from "./Router.jsx";

import { DataContext } from "./Components/DataProvider/DataProvider.jsx";
import { Type } from "./Utility/action.type.js";
import { auth } from "./Utility/firebase.js";

function App() {
  const [, dispatch] = useContext(DataContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      dispatch({
        type: Type.SET_USER,
        user: authUser || null,
      });
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <Routing />;
}

export default App;
