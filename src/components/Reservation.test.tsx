import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Reservation } from "./Reservation";

describe("Reservation", () => {
  test("renders a list of reservation items", () => {
    const items = [
      { name: "Alice", checkin: "2026-05-01", checkout: "2026-05-05" },
      { name: "Bob", checkin: "2026-06-10", checkout: "2026-06-15" }
    ];

    render(<Reservation infoList={items} />);

    expect(screen.getByText(/name: alice/i)).toBeInTheDocument();
    expect(screen.getByText(/check-in date: 2026-05-01/i)).toBeInTheDocument();
    expect(screen.getByText(/check-out date: 2026-05-05/i)).toBeInTheDocument();
    expect(screen.getByText(/name: bob/i)).toBeInTheDocument();
    expect(screen.getByText(/check-in date: 2026-06-10/i)).toBeInTheDocument();
    expect(screen.getByText(/check-out date: 2026-06-15/i)).toBeInTheDocument();
  });
});
