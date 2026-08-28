import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import CropRanking from "../components/recommendation/CropRanking";

describe("CropRanking", () => {
  const mockRankings = [
    { cropName: "Green Gram", score: 87 },
    { cropName: "Groundnut", score: 81 },
    { cropName: "Maize", score: 74 },
  ];

  test("renders all crop names", () => {
    render(<CropRanking rankings={mockRankings} />);
    expect(screen.getByText("Green Gram")).toBeInTheDocument();
    expect(screen.getByText("Groundnut")).toBeInTheDocument();
    expect(screen.getByText("Maize")).toBeInTheDocument();
  });

  test("renders scores correctly", () => {
    render(<CropRanking rankings={mockRankings} />);
    expect(screen.getByText("87/100")).toBeInTheDocument();
  });
});