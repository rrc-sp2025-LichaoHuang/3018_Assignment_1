import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as ticketService from "../services/ticketService";
import { TicketPriority, TicketStatus } from "../../../data/tickets";

const VALID_PRIORITIES: TicketPriority[] = [
  "critical",
  "high",
  "medium",
  "low",
];

const VALID_STATUSES: TicketStatus[] = [
  "open",
  "in-progress",
  "resolved",
];

export const getAllTickets = (req: Request, res: Response): void => {
  const tickets = ticketService.getAllTickets();

  res.status(HTTP_STATUS.OK).json({
    message: "Tickets retrieved successfully",
    data: tickets,
  });
};

export const getTicketById = (req: Request, res: Response): void => {
    const id = Number(req.params.id);
    const ticket = ticketService.getTicketById(id);

    if(!ticket) {
        res.status(HTTP_STATUS.NOT_FOUND).json({
            message: "Ticket not found."
        });
        return;
    }

    res.status(HTTP_STATUS.OK).json({
        message: "ticket retrieved successfully.",
        data: ticket
    });
};

export const createTicket = (req: Request, res: Response): void => {
  const { title, description, priority, createdAt } = req.body;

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

  if (!priority || !VALID_PRIORITIES.includes(priority)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid priority. Must be one of: critical, high, medium, low",
    });
    return;
  }

  const newTicket = ticketService.createTicket({
    title,
    description,
    priority,
    createdAt: createdAt ? new Date(createdAt) : new Date(),
  });

  res.status(HTTP_STATUS.CREATED).json({
    message: "Ticket created successfully",
    data: newTicket,
  });
};


export const updateTicket = (req: Request, res: Response): void => {
  const id = Number(req.params.id);
  const { priority, status } = req.body;

  if (priority && !VALID_PRIORITIES.includes(priority)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid priority. Must be one of: critical, high, medium, low",
    });
    return;
  }

  if (status && !VALID_STATUSES.includes(status)) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message:
        "Invalid status. Must be one of: open, in-progress, resolved",
    });
    return;
  }

  const updatedTicket = ticketService.updateTicket(id, {
    priority,
    status,
  });

  if (!updatedTicket) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Ticket updated successfully",
    data: updatedTicket,
  });
};

export const deleteTicket = (req: Request, res: Response): void => {
  const id = Number(req.params.id);

  const deleted = ticketService.deleteTicket(id);

  if (!deleted) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Ticket deleted successfully",
  });
};

export const getTicketUrgency = (req: Request, res: Response): void => {
  const id = Number(req.params.id);

  const ticket = ticketService.getTicketById(id);

  if (!ticket) {
    res.status(HTTP_STATUS.NOT_FOUND).json({
      message: "Ticket not found",
    });
    return;
  }

  const urgency = ticketService.calculateTicketUrgency(ticket);

  res.status(HTTP_STATUS.OK).json({
    message: "Ticket urgency calculated successfully",
    data: urgency,
  });
};