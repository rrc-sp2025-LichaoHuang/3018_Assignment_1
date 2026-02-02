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
