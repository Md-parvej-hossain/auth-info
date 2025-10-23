import { createContext, useEffect, useState } from 'react';

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth } from './../fairbase/Fairbase.init';
import { GoogleAuthProvider } from 'firebase/auth';
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  console.log(user);
  const googlprovider = new GoogleAuthProvider();
  const registerUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const signInUser = (email, password) => {
    console.log(email, password);
   return signInWithEmailAndPassword(auth, email, password)
     
  };
  const googleSignIn = () => {
     return signInWithPopup(auth, googlprovider)
     
  };
  const logoutUser = () => {
    return signOut(auth);
  };

  const userInfo = {
    registerUser,
    signInUser,
    user,
    setUser,
    googleSignIn,
    logoutUser,
  };

  //setObjarvbar
  //one state change

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, currentUser => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
    });
    return () => {
      unSubscribe();
    };
  }, []);

  return (
    <div>
      <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;
