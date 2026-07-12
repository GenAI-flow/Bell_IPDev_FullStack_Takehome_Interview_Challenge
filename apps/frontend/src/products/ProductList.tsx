import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import type { Product } from "@shared/packages";

const API_BASE_URL = "http://localhost:3000/api";

interface Props {
  products: Product[];
}

export function ProductList({ products }: Props) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const types = [...new Set(products.map((p) => p.type))];
  const filteredProducts = products
    .filter((p) => activeFilter === null || p.type === activeFilter)
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  async function addToWishlist(product: Product) {
    try {
      await fetch(`${API_BASE_URL}/wishlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      setWishlistIds((prev) => new Set(prev).add(product.id));
      setToast({
        open: true,
        message: "Added to wishlist",
        severity: "success",
      });
    } catch {
      setToast({
        open: true,
        message: "Failed to add to wishlist",
        severity: "error",
      });
    }
  }

  async function removeFromWishlist(product: Product) {
    try {
      await fetch(`${API_BASE_URL}/wishlist/${product.id}`, {
        method: "DELETE",
      });
      setWishlistIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
      setToast({
        open: true,
        message: "Removed from wishlist",
        severity: "success",
      });
    } catch {
      setToast({
        open: true,
        message: "Failed to remove from wishlist",
        severity: "error",
      });
    }
  }

  return (
    <>
      <TextField
        size="small"
        placeholder="Search products…"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 2, width: 280 }}
      />
      <Stack
        direction="row"
        spacing={1}
        sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}
      >
        <Chip
          label="All"
          clickable
          onClick={() => setActiveFilter(null)}
          color={activeFilter === null ? "primary" : "default"}
        />
        {types.map((type) => (
          <Chip
            key={type}
            label={type}
            clickable
            onClick={() => setActiveFilter(type)}
            color={activeFilter === type ? "primary" : "default"}
          />
        ))}
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 3,
        }}
      >
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            sx={{ display: "flex", flexDirection: "column" }}
          >
            <CardMedia
              component="img"
              height="200"
              image={product.image}
              alt={product.name}
            />
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="h6" gutterBottom>
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {product.type}
              </Typography>
              <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 600 }}>
                £{product.price.toFixed(2)}
              </Typography>
            </CardContent>
            <CardActions>
              <Tooltip
                title={
                  wishlistIds.has(product.id)
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
              >
                <span>
                  <IconButton
                    color="error"
                    onClick={() =>
                      wishlistIds.has(product.id)
                        ? removeFromWishlist(product)
                        : addToWishlist(product)
                    }
                  >
                    {wishlistIds.has(product.id) ? (
                      <Favorite />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                </span>
              </Tooltip>
            </CardActions>
          </Card>
        ))}
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
}
