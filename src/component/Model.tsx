import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

const Transition = React.forwardRef(function Transition(
  props: {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});
interface IModal {
  open: boolean;
  handleClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Model({ open, handleClose, title, children }: IModal) {
  return (
    <React.Fragment>
      <Dialog
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "15px",
            p: 1,
            textAlign: "center",
          },
        }}
        open={open}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>{title}</DialogTitle>
        {children}
      </Dialog>
    </React.Fragment>
  );
}
