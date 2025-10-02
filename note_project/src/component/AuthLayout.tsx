import React, { Component } from 'react'
import { Outlet } from 'react-router-dom'

export default class AuthLayout extends Component {
  render() {
    return (
      <div>
        <h1>AuthLayout</h1>
        <Outlet />
      </div>
    )
  }
}
