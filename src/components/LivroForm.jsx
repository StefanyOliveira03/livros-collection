import React, { useState } from "react";
import { TextField, Button, Grid, Paper, Typography } from "@mui/material";

const formStyle = {
  padding: "16px",
  maxWidth: "400px",
  margin: "auto",
  borderRadius: "12px"
};

const buttonStyle = { marginRight: "8px" };

function LivroForm({ handleAddLivro, setShowForm }) {
  const [newLivro, setNewLivro] = useState({ title: "", author: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLivro({ ...newLivro, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newLivro.title || !newLivro.author) {
      alert("Preencha todos os campos!");
      return;
    }
    handleAddLivro(newLivro);
    setNewLivro({ title: "", author: "" });
  };

  return (
    <Paper elevation={3} style={formStyle}>
      <Typography variant="h6" gutterBottom>
        Adicionar Livro
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Título"
              name="title"
              value={newLivro.title}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Autor"
              name="author"
              value={newLivro.author}
              onChange={handleInputChange}
            />
          </Grid>
        </Grid>
        <div style={{ marginTop: "16px" }}>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            style={buttonStyle}
          >
            Adicionar
          </Button>
          <Button onClick={() => setShowForm(false)} style={buttonStyle}>
            Cancelar
          </Button>
        </div>
      </form>
    </Paper>
  );
}

export default LivroForm;
