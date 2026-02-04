import { Typography } from "@mui/material";

export default function AuthorizedUsers({ users }) {
  if (!users || users.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        list, of, authorized, users
      </Typography>
    );
  }

  return (
    <Typography variant="body2" color="text.secondary">
      {users.join(", ")}
    </Typography>
  );
}
