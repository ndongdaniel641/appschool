import { describe, it, expect, vi } from 'vitest'
import { render, screen } from "@testing-library/react";
import Home from '../../component/Home';
import React from 'react';

it("affiche le titre de la page d’accueil", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { name: /Bienvenue sur la page d’accueil/i })
  ).toBeInTheDocument();
});
