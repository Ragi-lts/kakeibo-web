import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import { blueGrey } from "@mui/material/colors";
import RegisterForm from "../Forms/RegisterForm";

export default function RegisterTab() {
  return (
    <Box sx={{ p: 1 }}>
      <Grid
        sx={{ alignItems: "center", justifyContent: "space-between" }}
        container
      >
        <Grid size={9}>
          <Typography color="textPrimary">項目を入力してください。</Typography>
        </Grid>
      </Grid>
      <Paper
        sx={{ my: 1, px: 1, py: 2 }}
        elevation={8}
        variant="outlined"
        style={{ background: blueGrey[50] }}
      >
        <RegisterForm />
      </Paper>
    </Box>
  );
}
