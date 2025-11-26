import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


// import React, { use } from 'react';
// import { AuthContext } from '../contexts/AuthContext/AuthContext';

// const useAuth = () => {
//     const authInfo = use(AuthContext);
//     return authInfo;
// };

// export default useAuth;