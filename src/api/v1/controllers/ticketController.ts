import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as ticketService from "../services/ticketService";
import { TicketPriority, TicketStatus } from "../../../data/tickets";

/**
 * Valid priority values for tickets
 * Used to validate incoming request data
 */
const VALID_PRIORITIES: TicketPriority[] = [
  "critical",
  "high",
  "medium",
  "low",
];

/**
 * Valid status values for tickets
 * Used when updating ticket status
 */
const VALID_STATUSES: TicketStatus[] = [
  "open",
  "in-progress",
  "resolved",
];

/**
 * GET /api/v1/tickets
 * Retrieves all tickets from the system
 */
export const getAllTickets = (req: Request, res: Response): void => {
  const tickets = ticketService.getAllTickets();

  res.status(HTTP_STATUS.OK).json({
    message: "Tickets retrieved successfully",
    data: tickets,
  });
};

/**
 * GET /api/v1/tickets/:id
 * Retrieves a single ticket by its ID
 */
export const getTicketById = (req: Request, res: Response): void => {
  // Extract ticket ID from URL parameters
  const id = Number(req.params.id);

  // Fetch ticket from service layer
  const ticket = ticketService.getTicketById(id);

  // Handle case where ticket does not exist
  if (!ticket) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found.",
    });
    return;
  }

  // Return ticket data
  res.status(HTTP_STATUS.OK).json({
    message: "Ticket retrieved successfully.",
    data: ticket,
  });
};

/**
 * POST /api/v1/tickets
 * Creates a new support ticket
 */
export const createTicket = (req: Request, res: Response): void => {
  // Extract required fields from request body
  const { title, description, priority, createdAt } = req.body;

  // Validate required fields
  if (!title) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: "Missing required field: title",
    });
    return;
  }

  if (!description) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: "Missing required field: description",
    });
    return;
  }

  // Validate priority value
  if (!priority || !VALID_PRIORITIES.includes(priority)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid priority. Must be one of: critical, high, medium, low",
    });
    return;
  }

  // Create ticket using service layer
  const newTicket = ticketService.createTicket({
    title,
    description,
    priority,
    // Allow manual createdAt for testing/demo purposes
    createdAt: createdAt ? new Date(createdAt) : new Date(),
  });

  // Return created ticket
  res.status(HTTP_STATUS.CREATED).json({
    message: "Ticket created successfully",
    data: newTicket,
  });
};

/**
 * PUT /api/v1/tickets/:id
 * Updates priority and/or status of an existing ticket
 */
export const updateTicket = (req: Request, res: Response): void => {
  // Extract ticket ID from URL
  const id = Number(req.params.id);

  // Extract updatable fields from request body
  const { priority, status } = req.body;

  // Validate priority if provided
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid priority. Must be one of: critical, high, medium, low",
    });
    return;
  }

  // Validate status if provided
  if (status && !VALID_STATUSES.includes(status)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid status. Must be one of: open, in-progress, resolved",
    });
    return;
  }

  // Update ticket via service layer
  const updatedTicket = ticketService.updateTicket(id, {
    priority,
    status,
  });

  // Handle ticket not found
  if (!updatedTicket) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  // Return updated ticket
  res.status(HTTP_STATUS.OK).json({
    message: "Ticket updated successfully",
    data: updatedTicket,
  });
};

/**
 * DELETE /api/v1/tickets/:id
 * Deletes a ticket by its ID
 */
export const deleteTicket = (req: Request, res: Response): void => {
  // Extract ticket ID from URL
  const id = Number(req.params.id);

  // Attempt to delete ticket
  const deleted = ticketService.deleteTicket(id);

  // Handle ticket not found
  if (!deleted) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  // Confirm deletion
  res.status(HTTP_STATUS.OK).json({
    message: "Ticket deleted successfully",
  });
};

/**
 * GET /api/v1/tickets/:id/urgency
 * Calculates and returns urgency information for a ticket
 */
export const getTicketUrgency = (req: Request, res: Response): void => {
  // Extract ticket ID from URL
  const id = Number(req.params.id);

  // Retrieve ticket from service layer
  const ticket = ticketService.getTicketById(id);

  // Handle ticket not found
  if (!ticket) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  // Calculate urgency using business logic
  const urgency = ticketService.calculateTicketUrgency(ticket);

  // Return urgency data
  res.status(HTTP_STATUS.OK).json({
    message: "Ticket urgency calculated successfully",
    data: urgency,
  });
};