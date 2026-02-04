import { Button, Box, Typography, TextField } from "@mui/material";

export default function HWSetRow({ hwSet, nameOnly = false, controlsOnly = false }) {
  // nameOnly: render just the HW name
  // controlsOnly: render just the controls (input + buttons)
  if (nameOnly) {
    return (
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">{hwSet.name}: {hwSet.current}/{hwSet.max}</Typography>
      </Box>
    );
  }

  if (controlsOnly) {
    return (
      <Box sx={{ display: "flex", gap: 2, mb: 3, justifyContent: 'flex-start' }}>
        <TextField
          label="Enter qty"
          variant="outlined"
          sx={{ minWidth: 140 }}
          InputProps={{ sx: { backgroundColor: "#ffffff" } }}
          size="small"
        />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#e8e8e8",
            color: "rgba(0,0,0,0.87)",
            '&:hover': { backgroundColor: '#dcdcdc' },
          }}
        >
          CHECK IN
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#e8e8e8",
            color: "rgba(0,0,0,0.87)",
            '&:hover': { backgroundColor: '#dcdcdc' },
          }}
        >
          CHECK OUT
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "200px auto", alignItems: "center", mb: 3 }}>
      <Typography variant="h5">{hwSet.name}: {hwSet.current}/{hwSet.max}</Typography>
      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField label="Enter qty" variant="outlined" sx={{ minWidth: 140 }} InputProps={{ sx: { backgroundColor: "#ffffff" } }} size="small" />
        <Button variant="contained" sx={{ backgroundColor: "#e8e8e8", color: "rgba(0,0,0,0.87)", '&:hover': { backgroundColor: '#dcdcdc' } }}>CHECK IN</Button>
        <Button variant="contained" sx={{ backgroundColor: "#e8e8e8", color: "rgba(0,0,0,0.87)", '&:hover': { backgroundColor: '#dcdcdc' } }}>CHECK OUT</Button>
      </Box>
    </Box>
  );
}
