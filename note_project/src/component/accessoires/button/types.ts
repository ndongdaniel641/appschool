import { ButtonProps } from "@mui/material";
import { PropsWithChildren } from "react";

export interface IButtonProps extends PropsWithChildren {
  type: "button" | "submit" | "reset" | undefined;
  variant?: "text" | "outlined" | "contained" | undefined;
  color?: ButtonProps["color"] | undefined;
  disabled?: boolean;
  dataCy?: string;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}
