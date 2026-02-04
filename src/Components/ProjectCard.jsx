import { Button, Card, Typography, Box } from "@mui/material";
import HWSetRow from "./HWSetRow";
import AuthorizedUsers from "./AuthorizedUsers";

export default function ProjectCard({ project, onToggleJoin, index }) {
  const isAlt = typeof index === 'number' ? index % 2 === 1 : false;

  return (
    <Card
      sx={{
        maxWidth: 1100,
        mx: "auto",
        mb: 6,
        p: 5,
        borderRadius: 2,
        backgroundColor: isAlt ? "rgba(212, 237, 218, 0.85)" : undefined,
        borderColor: isAlt ? "rgba(166, 221, 176, 0.8)" : undefined,
      }}
      variant={isAlt ? "outlined" : "elevation"}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 420px 140px", gap: 2, alignItems: "center" }}>
        {/* LEFT */}
        <Box sx={{display: "flex", alignItems: "center",gap: 2,}}>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: "bold" }}>{project.title || project.name}</Typography>
          <AuthorizedUsers users={project.users} />
        </Box>

        {/* MIDDLE */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center' }}>
            <Box sx={{ pr: 2 }}>
              {project.hwSets.map((set) => (
                <HWSetRow key={set.name} hwSet={set} nameOnly />
              ))}
            </Box>

            <Box sx={{ pl: 2 }}>
              {project.hwSets.map((set) => (
                <HWSetRow key={set.name + '-ctrl'} hwSet={set} controlsOnly />
              ))}
            </Box>
          </Box>
        </Box>

        {/* RIGHT */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "center", height: '100%' }}>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                width: 96,
                minWidth: 96,
                py: 1.5,
                textTransform: 'none',
                backgroundColor: "#e8e8e8",
                color: "rgba(0,0,0,0.87)",
                '&:hover': { backgroundColor: '#dcdcdc' },
              }}
              onClick={() => onToggleJoin(project.id)}
            >
              {project.joined ? "LEAVE" : "JOIN"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
