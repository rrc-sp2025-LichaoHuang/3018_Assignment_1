import { tickets, Ticket } from "../../../data/tickets";

export interface TicketUrgencyResult {
  ticketAge: number;
  urgencyScore: number;
  urgencyLevel: string;
}

/**
 * Get all tickets
 */
export const getAllTickets = (): Ticket[] => {
  return structuredClone(tickets);
};

/**
 * Get ticket by ID
 */
export const getTicketById = (id: number): Ticket | undefined => {
  return tickets.find((ticket) => ticket.id === id);
};