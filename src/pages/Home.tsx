import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import CardPost from "../component/CardPost";
import AddIcon from "@mui/icons-material/Add";
import { Button, Typography } from "@mui/material";
import Model from "../component/Model";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import type { IAuthResponse, ICreateProduct, IProduct } from "../interfaces";
import CookiesServices from "../services/CookiesServices";
import {
  useAddPostMutation,
  useDeletePostMutation,
  useGetAllPostsQuery,
  useUpdatePostMutation,
} from "../lib/PostsSlice";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import ErrorHandler from "../component/error/ErrorHandler";
import toast from "react-hot-toast";
let dataToken: IProduct[] = [];

const Home = () => {
  /* -------------------------COOKIES--------------------------- */
  const dataUser = CookiesServices.get("dataUser") as IAuthResponse | null;
  const user = dataUser?.user;
  /* -------------------------state------------------------ */
  const [openAdd, setOpenAdd] = React.useState<boolean>(false);
  const [openEdit, setOpenAddEdit] = React.useState<boolean>(false);
  const [openDelete, setOpenDelete] = React.useState<boolean>(false);
  const [currentDataUpdate, setCurrentDataUpdate] = React.useState<IProduct>({
    id: 1,
    title: " ",
    description: "",
    image: "",
    userId: 1,
  });
  const [dataProduct, setDataProduct] = useState<ICreateProduct>({
    title: "",
    description: "",
    image: "",
    userId: user?.id ?? 0,
  });
  const [idDelete, setIdDelete] = React.useState<number>(1);
  /* -----------------HOOKS----------------- */
  const { data, isLoading, error } = useGetAllPostsQuery();
  const [sentDataRegister] = useAddPostMutation();
  const [sentDataUpdate] = useUpdatePostMutation();
  const [sentDataDelete] = useDeletePostMutation();
  /* -----------------HANDLER----------------- */
  const handlerReset = () => {
    setCurrentDataUpdate({
      id: 1,
      title: " ",
      description: "",
      image: "",
      userId: 1,
    });
  };
  const handleClickOpen = () => {
    setOpenAdd(true);
  };
  const handleClose = () => {
    setOpenAdd(false);
  };
  const handleCloseEdit = () => {
    setOpenAddEdit(false);
  };
  const handleCloseDelete = () => {
    setOpenDelete(false);
  };
  const handleOpenDelete = (id: number) => {
    setIdDelete(id);
    setOpenDelete(true);
  };
  const handlerGetDataInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setDataProduct({
      ...dataProduct,
      [name]: value,
    });
  };
  const handlerGetDataInputUpdate = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value, name } = e.target;
    setCurrentDataUpdate({
      ...currentDataUpdate,
      [name]: value,
    });
  };
  const handleClickOpenEdit = (idx: number) => {
    if (data && data[idx]) {
      setCurrentDataUpdate(data[idx]);
      setOpenAddEdit(true);
    }
  };
  const handlerAddPosts = async () => {
    try {
      await sentDataRegister(dataProduct).unwrap();
      handleClose();
      toast.success("Post added successfully!");
    } catch (err) {
      toast.error("Failed to add post!");
      console.log(err);
    }
  };
  const handlerUpdate = async () => {
    try {
      await sentDataUpdate(currentDataUpdate).unwrap();
      handlerReset();
      setOpenAddEdit(false);
      toast.success("Post updated successfully!");
    } catch (err) {
      toast.error("Failed to update post!");
      console.log(err);
    }
  };
  const handlerDelete = async () => {
    try {
      await sentDataDelete(idDelete).unwrap();
      handleCloseDelete();
      toast.success(" Post deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete post!");
      console.log(err);
    }
  };
  /* ---------------selected data display--------------- */
  if (data && user) {
    dataToken = data.filter((el: IProduct) => {
      return el.userId === user?.id;
    });
  } else {
    dataToken = data?.slice(0, 12) ?? [];
  }
  if (dataToken.length == 0) {
    dataToken = data?.slice(0, 12) ?? [];
  }
  /* -----------------Render----------------- */
  const renderCards = dataToken?.map(
    ({ image, description, title, id }: IProduct, idx) => (
      <Grid key={id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <CardPost
          idx={idx}
          id={id}
          title={title}
          description={description}
          image={image}
          handleClickOpenEdit={handleClickOpenEdit}
          handleOpenDelete={handleOpenDelete}
        />
      </Grid>
    )
  );

  /* ---------------loading------------------ */
  if (isLoading)
    return (
      <Stack
        spacing={1}
        sx={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      >
        <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
        <Skeleton variant="circular" width={60} height={50} />
        <Skeleton variant="rectangular" width={310} height={60} />
        <Skeleton variant="rounded" width={210} height={60} />
      </Stack>
    );
  /* ------------------error------------------ */
  if (error) {
    console.log("RTK Error =>", error);
    return (
      <Typography
        variant="body1"
        gutterBottom
        sx={{
          position: "fixed",
          top: "20%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      >
        <ErrorHandler title="Server Error" statusCode={500} />
      </Typography>
    );
  }
  return (
    <>
      {/* post */}
      <Box
        component={"div"}
        textAlign={"center"}
        sx={{
          fontWeight: "bolder",
          mt: "80px",
          fontSize: "3rem",
        }}
      >
        POSTS
      </Box>
      {/* grid posts */}
      <Box sx={{ flexGrow: 1, py: 4, my: 5 }}>
        <Grid container spacing={2}>
          {renderCards}
        </Grid>
      </Box>
      {/* btn add + */}
      {user && (
        <Button
          color="primary"
          sx={{
            width: "4rem",
            height: "4rem",
            position: "fixed",
            bottom: 30,
            right: 30,
            backgroundColor: "#413f3f3b",
            borderRadius: "50%",
          }}
          onClick={handleClickOpen}
        >
          <AddIcon sx={{ fontSize: "3rem" }} />
        </Button>
      )}
      {/* modal add product */}
      <Model open={openAdd} title="New Post" handleClose={handleClose}>
        <Box
          component="form"
          sx={{ "& > :not(style)": { m: 1, width: "90%", my: "1rem" } }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="outlined-basic"
            value={dataProduct.title}
            onChange={handlerGetDataInput}
            label="Title"
            variant="outlined"
            name="title"
          />
          <TextField
            value={dataProduct.description}
            onChange={handlerGetDataInput}
            id="outlined-basic"
            label="Description"
            variant="outlined"
            name="description"
          />
          <TextField
            id="outlined-basic"
            value={dataProduct.image}
            onChange={handlerGetDataInput}
            label="ImgUrl"
            variant="outlined"
            name="image"
          />
          <Button
            variant="contained"
            onClick={handlerAddPosts}
            sx={{ width: "50% !important" }}
          >
            Add Post
          </Button>
        </Box>
      </Model>
      {/* modal Update product */}
      <Model open={openEdit} title="Update Post" handleClose={handleCloseEdit}>
        <Box
          component="form"
          sx={{ "& > :not(style)": { m: 1, width: "90%", my: "1rem" } }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="outlined-basic"
            label="Title"
            variant="outlined"
            name="title"
            value={currentDataUpdate.title}
            onChange={handlerGetDataInputUpdate}
          />
          <TextField
            id="outlined-basic"
            label="Description"
            variant="outlined"
            name="description"
            value={currentDataUpdate.description}
            onChange={handlerGetDataInputUpdate}
          />
          <TextField
            id="outlined-basic"
            label="ImgUrl"
            variant="outlined"
            value={currentDataUpdate.image}
            onChange={handlerGetDataInputUpdate}
          />
          <Button
            variant="contained"
            name="image"
            onClick={handlerUpdate}
            sx={{ width: "50% !important" }}
          >
            update
          </Button>
        </Box>
      </Model>
      {/* modal Delete post */}
      <Model
        open={openDelete}
        title="Delete Post"
        handleClose={handleCloseDelete}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Are you sure you want to delete this post?
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              color="error"
              onClick={() => handlerDelete()}
            >
              Confirm
            </Button>
            <Button variant="outlined" onClick={handleCloseDelete}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Model>
    </>
  );
};

export default Home;
