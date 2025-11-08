//ai code ... 
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

const CustomPagination = styled(Pagination)(({ theme }) => ({
  "& .MuiPagination-ul": {
    borderRadius: "16px",
    padding: "8px 12px",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(8px)",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
  },
  "& .MuiPaginationItem-root": {
    color: "#fff",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    fontWeight: 600,
    margin: "0 4px",
  },
  "& .MuiPaginationItem-root:hover": {
    backgroundColor: "rgba(56, 116, 255, 0.25)",
    transform: "translateY(-2px)",
    boxShadow: "0 0 10px rgba(56,116,255,0.5)",
  },
  "& .Mui-selected": {
    backgroundColor: "#3874ff !important",
    color: "#fff",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(56,116,255,0.6)",
  },
  "& .MuiPaginationItem-previousNext": {
    color: "#fff",
    borderRadius: "50%",
  },
}));

export default function DarkPagination({ page, setPage }) {
  const handleChange = (event, value) => {
    setPage(value);
  };

  return (
    <Stack spacing={2} alignItems="center" sx={{ mt: 5 }}>
      <CustomPagination
        count={10}
        page={page}
        onChange={handleChange}
        variant="outlined"
        shape="rounded"
        size="large"
      />
    </Stack>
  );
}

