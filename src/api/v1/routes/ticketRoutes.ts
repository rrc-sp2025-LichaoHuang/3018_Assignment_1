import { Router } from "express";
import {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
  getTicketUrgency,
} from "../controllers/ticketController";

const router = Router();

/**
 * GET /api/v1/tickets
 * Get all tickets
 */
router.get("/", getAllTickets);

/**
 * GET /api/v1/tickets/:id
 * Get ticket by ID
 */
router.get("/:id", getTicketById);

/**
 * POST /api/v1/tickets
 * Create a new ticket
 */
router.post("/", createTicket);

/**
 * PUT /api/v1/tickets/:id
 * Update ticket priority/status
 */
router.put("/:id", updateTicket);

/**
 * DELETE /api/v1/tickets/:id
 * Delete ticket
 */
router.delete("/:id", deleteTicket);

/**
 * GET /api/v1/tickets/:id/urgency
 * Calculate ticket urgency
 */
router.get("/:id/urgency", getTicketUrgency);

export default router;