import { calculateTicketUrgency } from "../src/api/v1/services/ticketService";
import { Ticket } from "../src/data/tickets";

describe("Ticket Service - Urgency Calculation", () => {

  it("should calculate LOW urgency for a recent low-priority ticket", () => {
    // ARRANGE
    // Low priority, created today → age ≈ 0 days
    const ticket: Ticket = {
      id: 1,
      title: "Low priority test",
      description: "Test description",
      priority: "low",
      status: "open",
      createdAt: new Date(),
    };

    // ACT
    const result = calculateTicketUrgency(ticket);

    // ASSERT
    expect(result.urgencyScore).toBeGreaterThanOrEqual(10);
    expect(result.urgencyLevel).toBe(
      "Low urgency. Address when capacity allows."
    );
  });

  it("should calculate MODERATE urgency for an older medium-priority ticket", () => {
    // ARRANGE
    // Medium priority (20) + 5 days * 5 = 45 → MODERATE
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    const ticket: Ticket = {
      id: 2,
      title: "Medium priority test",
      description: "Test description",
      priority: "medium",
      status: "open",
      createdAt: fiveDaysAgo,
    };

    // ACT
    const result = calculateTicketUrgency(ticket);

    // ASSERT
    expect(result.urgencyScore).toBeGreaterThanOrEqual(30);
    expect(result.urgencyLevel).toBe(
      "Moderate. Schedule for attention."
    );
  });

  it("should calculate CRITICAL urgency for a high-priority old ticket", () => {
    // ARRANGE
    // High priority (30) + 10 days * 5 = 80 → CRITICAL
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

    const ticket: Ticket = {
      id: 3,
      title: "High priority test",
      description: "Test description",
      priority: "high",
      status: "open",
      createdAt: tenDaysAgo,
    };

    // ACT
    const result = calculateTicketUrgency(ticket);

    // ASSERT
    expect(result.urgencyScore).toBeGreaterThanOrEqual(80);
    expect(result.urgencyLevel).toBe(
      "Critical. Immediate attention required."
    );
  });

  it("should return zero urgency for a resolved ticket", () => {
    // ARRANGE
    // Resolved ticket should always have urgencyScore = 0
    const oldDate = new Date();
    oldDate.setDate(oldDate.getDate() - 20);

    const ticket: Ticket = {
      id: 4,
      title: "Resolved ticket",
      description: "Already fixed",
      priority: "critical",
      status: "resolved",
      createdAt: oldDate,
    };

    // ACT
    const result = calculateTicketUrgency(ticket);

    // ASSERT
    expect(result.urgencyScore).toBe(0);
    // According to current service logic, resolved tickets keep default LOW message
    expect(result.urgencyLevel).toBe(
      "Low urgency. Address when capacity allows."
    );
  });

});