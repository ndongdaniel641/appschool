import React from 'react'
import './styles.scss'
import { IButtonProps } from './types'
import { Button as MuiButton } from "@mui/material";

export default function Button(props : IButtonProps) {
  return (
    <MuiButton
    className={"mui-button " + props.className}
    type={props.type}
    color={props.color}
    variant={props.variant}
    disableElevation
    disabled={props.disabled}
    onClick={props.onClick}
    data-cy={props.dataCy}
  >
    {props.children}
  </MuiButton>
  )
}
