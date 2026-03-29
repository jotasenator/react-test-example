import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, test, vi } from "vitest"
import { ClientForm } from "./ClientForm"

describe("ClientForm", () => {
  test("renders form fields and submit button", () => {
    render(<ClientForm />)

    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/check in date/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/check out date/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument()
  })

  test("adds a reservation and clears fields on submit", async () => {
    const user = userEvent.setup()

    render(<ClientForm />)

    await user.type(screen.getByPlaceholderText(/name/i), "Test User")
    await user.type(screen.getByPlaceholderText(/check in date/i), "2026-04-01")
    await user.type(screen.getByPlaceholderText(/check out date/i), "2026-04-05")

    await user.click(screen.getByRole("button", { name: /submit/i }))

    expect(await screen.findByText(/name: test user/i)).toBeInTheDocument()
    expect(screen.getByText(/check-in date: 2026-04-01/i)).toBeInTheDocument()
    expect(screen.getByText(/check-out date: 2026-04-05/i)).toBeInTheDocument()

    expect(screen.getByPlaceholderText(/name/i)).toHaveValue("")
    expect(screen.getByPlaceholderText(/check in date/i)).toHaveValue("")
    expect(screen.getByPlaceholderText(/check out date/i)).toHaveValue("")
  });

  test("shows alert when fields are missing", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {})
    const user = userEvent.setup()

    render(<ClientForm />)

    await user.click(screen.getByRole("button", { name: /submit/i }))

    expect(alertSpy).toHaveBeenCalledWith("Please fill all the fields")
    alertSpy.mockRestore()
  });
});
