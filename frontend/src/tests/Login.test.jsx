import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import Login from "../pages/Login";
import { AuthProvider } from "../context/AuthContext";

const renderLogin = () =>
  render(
    <BrowserRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </BrowserRouter>
  );

describe("Login page", () => {
  test("renders email and password fields", () => {
    renderLogin();
    expect(screen.getByPlaceholderText("you@farm.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("••••••••")).toBeInTheDocument();
  });

  test("shows validation when submitting empty form", () => {
    renderLogin();
    const emailInput = screen.getByPlaceholderText("you@farm.com");
    expect(emailInput).toBeRequired();
  });

  test("updates input values on change", () => {
    renderLogin();
    const emailInput = screen.getByPlaceholderText("you@farm.com");
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(emailInput.value).toBe("test@example.com");
  });
});