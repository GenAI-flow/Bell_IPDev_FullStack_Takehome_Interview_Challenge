import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import type { Product } from "@shared/packages";
import { ProductList } from "./products/ProductList";

const API_BASE_URL = "http://localhost:3000/api";

function App() {
  const [storeName, setStoreName] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/store-name`)
      .then((res) => res.json())
      .then((data: { name: string }) => setStoreName(data.name))
      .catch(() => setError("Could not load store name. Please try again."));

    fetch(`${API_BASE_URL}/products`)
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data))
      .catch(() => setError("Could not load products. Please try again."));
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="h1">
            {storeName}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ flex: 1, py: 4 }}>
        {error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <ProductList products={products} />
        )}
      </Container>
    </Box>
  );
}

export default App;
