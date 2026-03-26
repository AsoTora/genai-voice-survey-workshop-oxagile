import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { WorkshopShell } from "../app/components/workshop-shell";

describe("WorkshopShell", () => {
  it("renders the starter workshop placeholder", () => {
    render(
      <MemoryRouter>
        <WorkshopShell />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /voice survey workshop/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/the live workshop starts on the \/demo route/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /open workshop demo/i }),
    ).toHaveAttribute("href", "/demo");
  });
});
