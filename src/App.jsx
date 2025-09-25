import React, { useState, useEffect } from "react";
import axios from "axios";
import LivroForm from "./components/LivroForm.jsx";
import LivroTable from "./components/LivroTable.jsx";
import {
  CssBaseline,
  Container,
  Typography,
  AppBar,
  Toolbar
} from "@mui/material";
import API_URL from "../configs";

const appBarStyle = {
  marginBottom: "20px",
  backgroundColor: "#6a1b9a", // roxo
  borderRadius: "12px"        // bordas arredondadas
};

const pageTitleStyle = {
  fontSize: "2rem",
  fontWeight: "bold",
  marginBottom: "20px",
  color: "#6a1b9a" // título em roxo
};

function App() {
  const [livros, setLivros] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchLivros();
  }, []);

  const fetchLivros = async () => {
    try {
      const response = await axios.get(`${API_URL}/livros`);
      setLivros(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  };

  const handleAddLivro = async (newLivro) => {
    try {
      await axios.post(`${API_URL}/livros`, newLivro);
      fetchLivros();
      setShowForm(false);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const handleDeleteLivro = async (livroId) => {
    try {
      await axios.delete(`${API_URL}/livros/${livroId}`);
      fetchLivros();
    } catch (error) {
      console.error("Erro ao excluir livro:", error);
    }
  };

  return (
    <div>
      <CssBaseline />
      <AppBar position="static" style={appBarStyle}>
        <Toolbar>
          <Typography variant="h6">📚 Coleção de Livros</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md">
        <Typography variant="h2" align="center" style={pageTitleStyle}>
          Coleção de Livros
        </Typography>
        {showForm ? (
          <LivroForm handleAddLivro={handleAddLivro} setShowForm={setShowForm} />
        ) : (
          <LivroTable
            livros={livros}
            handleDeleteLivro={handleDeleteLivro}
            setShowForm={setShowForm}
          />
        )}
      </Container>
    </div>
  );
}

export default App;
