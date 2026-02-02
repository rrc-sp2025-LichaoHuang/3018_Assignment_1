import request from "supertest";
import app from "../src/app";
import { tickets } from "../src/data/tickets";

describe("Ticket Routes", () => {

  /**
   * GET /api/v1/tickets
   */
  describe("GET /api/v1/tickets", () => {
    it("should return all tickets", async () => {
      // ARRANGE
      // (no setup required for this endpoint)

      // ACT
      const response = await request(app).get("/api/v1/tickets");

      // ASSERT
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("data");
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  /**
   * GET /api/v1/tickets/:id
   */
  describe("GET /api/v1/tickets/:id", () => {
    it("should return a single ticket when valid ID is provided", async () => {
      // ARRANGE
      const ticketId = 1;

      // ACT
      const response = await request(app).get(
        `/api/v1/tickets/${ticketId}`
      );

      // ASSERT
      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("id", ticketId);
    });

    it("should return 404 when ticket does not exist", async () => {
      // ARRANGE
      const invalidId = 999;

      // ACT
      const response = await request(app).get(
        `/api/v1/tickets/${invalidId}`
      );

      // ASSERT
      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Ticket not found.");
    });
  });

  /**
   * POST /api/v1/tickets
   */
  describe("POST /api/v1/tickets", () => {
    it("should create a new ticket with valid data", async () => {
      // ARRANGE
      const newTicket = {
        title: "Test ticket",
        description: "Created from test",
        priority: "low",
      };

      // ACT
      const response = await request(app)
        .post("/api/v1/tickets")
        .send(newTicket);

      // ASSERT
      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.title).toBe(newTicket.title);
      expect(response.body.data.status).toBe("open");
    });

    it("should return 400 if title is missing", async () => {
      // ARRANGE
      const invalidTicket = {
        description: "Missing title",
        priority: "low",
      };

      // ACT
      const response = await request(app)
        .post("/api/v1/tickets")
        .send(invalidTicket);

      // ASSERT
      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Missing required field: title");
    });
  });

  /**
   * PUT /api/v1/tickets/:id
   */
  describe("PUT /api/v1/tickets/:id", () => {
    it("should update ticket priority", async () => {
      // ARRANGE
      const ticketId = 1;
      const updateData = { priority: "high" };

      // ACT
      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .send(updateData);

      // ASSERT
      expect(response.status).toBe(200);
      expect(response.body.data.priority).toBe("high");
    });
  });

  /**
   * DELETE /api/v1/tickets/:id
   */
  describe("DELETE /api/v1/tickets/:id", () => {
    it("should delete a ticket", async () => {
      // ARRANGE
      const idToDelete = tickets[tickets.length - 1].id;

      // ACT
      const response = await request(app).delete(
        `/api/v1/tickets/${idToDelete}`
      );

      // ASSERT
      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Ticket deleted successfully");
    });
  });

});