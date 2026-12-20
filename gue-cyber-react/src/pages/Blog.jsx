import { Box, Container, Typography } from "@mui/material";

export default function Blog() {
  return (
    <main>
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h1" sx={{ mb: 3 }}>Blog</Typography>
          <Typography>Articles are coming soon.</Typography>
        </Container>
      </Box>
    </main>
  );
}
