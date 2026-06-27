import { useState } from "react";
import app from "./Firebase/firebaseconfig";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const auth = getAuth(app);

const provider = new GoogleAuthProvider();  

function App() {
  const [user, setUser] = useState(null);

  async function handleLogin() {
    try {
      const result = await signInWithPopup(auth, provider);

      setUser(result.user);
    } catch (error) {
      console.log(error);
    }
  }

  async function handleLogout() {
    await signOut(auth);

    setUser(null);
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "60px",
      }}
    >
      <h1>Google Authentication</h1>

      {!user ? (
        <button onClick={handleLogin}>
          Sign In With Google
        </button>
      ) : (
        <>
          <img
            src={user.photoURL}
            width="100"
            style={{ borderRadius: "50%" }}
          />

          <h2>{user.displayName}</h2>

          <p>{user.email}</p>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </div>
  );
}

export default App;