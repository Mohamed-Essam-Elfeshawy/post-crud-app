import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import { Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import type { CardPostProps, IAuthResponse } from "../interfaces";
import CookiesServices from "../services/CookiesServices";
import { sliceText } from "../utils";

export default function CardPost({
  handleOpenDelete,
  handleClickOpenEdit,
  description,
  image,
  title,
  idx,
  id,
}: CardPostProps) {
  /* -------------------------COOKIES--------------------------- */
  const dataUser = CookiesServices.get("dataUser") as IAuthResponse | null;
  const user = dataUser?.user;
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia component="img" height="180" image={image} alt={title} />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {sliceText(description, 60)}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* left */}
        <Box>
          <Button size="small" color="primary">
            {user?.username}
          </Button>
        </Box>
        {/* Right */}
        {user && (
          <Box>
            <Button
              size="small"
              variant="contained"
              color="success"
              sx={{ marginRight: "5px" }}
              onClick={() => {
                handleClickOpenEdit(idx);
              }}
            >
              <EditSquareIcon sx={{ color: "#fff" }} />
            </Button>
            <Button
              size="small"
              variant="contained"
              color="error"
              onClick={() => {
                handleOpenDelete(id);
              }}
            >
              <DeleteIcon sx={{ color: "#fff" }} />
            </Button>
          </Box>
        )}
      </CardActions>
    </Card>
  );
}
