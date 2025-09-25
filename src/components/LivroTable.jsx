import React, { useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

const tableStyle = {
  minWidth: 650,
  margin: "auto",
  marginTop: "20px",
  borderRadius: "12px"
};

const headerCellStyle = {
  backgroundColor: "#f5f5f5",
  fontWeight: "bold"
};

function LivroTable({ livros, handleDeleteLivro, setShowForm }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [livroToDelete, setLivroToDelete] = useState(null);

  const handleConfirmDelete = () => {
    if (livroToDelete) {
      handleDeleteLivro(livroToDelete.id);
      setLivroToDelete(null);
    }
    setOpenDialog(false);
  };

  const handleOpenDialog = (livro) => {
    setLivroToDelete(livro);
    setOpenDialog(true);
  };

  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6">Lista de Livros</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleOutlineIcon />}
          onClick={() => setShowForm(true)}
        >
          Adicionar Livro
        </Button>
      </Box>

      <TableContainer component={Paper} style={tableStyle}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={headerCellStyle} align="center">
                Título
              </TableCell>
              <TableCell style={headerCellStyle} align="center">
                Autor
              </TableCell>
              <TableCell style={headerCellStyle} align="center">
                Ações
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {livros.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  <Typography variant="subtitle1">
                    Não há livros disponíveis.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              livros.map((livro) => (
                <TableRow key={livro.id}>
                  <TableCell align="center">{livro.title}</TableCell>
                  <TableCell align="center">{livro.author}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleOpenDialog(livro)}
                    >
                      Excluir
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirmar Exclusão</DialogTitle>
        <DialogContent>
          Tem certeza de que deseja excluir "{livroToDelete?.title}"?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="primary">
            Cancelar
          </Button>
          <Button onClick={handleConfirmDelete} color="error">
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default LivroTable;
