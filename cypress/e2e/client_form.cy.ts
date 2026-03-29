describe("ClientForm E2E", () => {
  beforeEach(() => {
    cy.visit("/")
  })

  it("renders the form fields and submit button", () => {
    cy.get('input[name="name"]').should("exist")
    cy.get('input[name="checkin"]').should("exist")
    cy.get('input[name="checkout"]').should("exist")
    cy.contains("button", "Submit").should("exist")
  })

  it("shows an alert when no fields are filled", () => {
    cy.get('input[name="name"]').should("exist")
    cy.get('input[name="checkin"]').should("exist")
    cy.get('input[name="checkout"]').should("exist")

    cy.on("window:alert", (alertText) => {
      expect(alertText).to.equal("Please fill all the fields")
    })

    cy.contains("button", "Submit").click()
  })

  it("submits a reservation and displays it", () => {
    cy.get('input[name="name"]').type("Cypress User 1")
    cy.get('input[name="checkin"]').type("2026-04-01")
    cy.get('input[name="checkout"]').type("2026-04-05")
    cy.contains("button", "Submit").click()

    cy.contains("name: Cypress User").should("be.visible")
    cy.contains("Check-in Date: 2026-04-01").should("be.visible")
    cy.contains("Check-out Date: 2026-04-05").should("be.visible")
  })

  it("submits a second reservation and displays it", () => {
    cy.get('input[name="name"]').type("Cypress User 1")
    cy.get('input[name="checkin"]').type("2026-04-01")
    cy.get('input[name="checkout"]').type("2026-04-05")
    cy.contains("button", "Submit").click()

    cy.get('input[name="name"]').type("Cypress User 2")
    cy.get('input[name="checkin"]').type("2026-04-10")
    cy.get('input[name="checkout"]').type("2026-04-15")
    cy.contains("button", "Submit").click()

    cy.contains("name: Cypress User 2").should("be.visible")
    cy.contains("Check-in Date: 2026-04-10").should("be.visible")
    cy.contains("Check-out Date: 2026-04-15").should("be.visible")
  })
})
