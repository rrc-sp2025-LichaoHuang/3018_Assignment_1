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

