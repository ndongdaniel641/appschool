import React, { useState } from "react";
import { TextField, Typography } from "@mui/material";
import Button from "./accessoires/button/button";

export default function Home() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Logique de connexion
    console.log("Login:", login);
    console.log("Password:", password);
    alert(`Connexion avec: ${login}`);
  };

  return (
    <div>
      <Typography variant="h4">Connexion</Typography>
      <TextField
        label="Login"
        variant="outlined"
        fullWidth
        margin="normal"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
      />
      <TextField
        label="Mot de passe"
        type="password"
        variant="outlined"
        fullWidth
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button
        type="button"
        variant="contained"
        color="primary"
        onClick={handleLogin}
      >
        Se connecter
      </Button>
    </div>
  );
}
