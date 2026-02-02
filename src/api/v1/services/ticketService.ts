import { tickets, Ticket } from "../../../data/tickets";

/**
 * Result returned by the ticket urgency calculation
 */
export interface TicketUrgencyResult {
  ticketAge: number;
  urgencyScore: number;
  urgencyLevel: string;
}

/**
 * Retrieve all tickets from the system
 * A deep clone is returned to prevent external mutation
 */
export const getAllTickets = (): Ticket[] => {
  return structuredClone(tickets);
};

/**
 * Retrieve a single ticket by its ID
 *
 * @param id Ticket ID
 * @returns Ticket if found, otherwise undefined
 */
export const getTicketById = (id: number): Ticket | undefined => {
  return tickets.find((ticket) => ticket.id === id);
};

/**
 * Calculate urgency details for a ticket
 *
 * Urgency is calculated based on:
 * - Ticket priority (base score)
 * - Ticket age (days since creation)
 * - Ticket status (resolved tickets have zero urgency)
 *
 * @param ticket Ticket to evaluate
 * @returns TicketUrgencyResult
 */
export const calculateTicketUrgency = (
  ticket: Ticket
): TicketUrgencyResult => {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  const ticketAge = Math.floor(
    (Date.now() - ticket.createdAt.getTime()) / MS_PER_DAY
  );

  let baseScore = 0;

  switch (ticket.priority) {
    case "critical":
      baseScore = 50;
      break;
    case "high":
      baseScore = 30;
      break;
    case "medium":
      baseScore = 20;
      break;
    case "low":
      baseScore = 10;
      break;
  }

  let urgencyScore = baseScore + ticketAge * 5;

  if (ticket.status === "resolved") {
    urgencyScore = 0;
  }

  let urgencyLevel = "Low urgency. Address when capacity allows.";

  if (urgencyScore >= 80) {
    urgencyLevel = "Critical. Immediate attention required.";
  } else if (urgencyScore >= 50) {
    urgencyLevel = "High urgency. Prioritize resolution.";
  } else if (urgencyScore >= 30) {
    urgencyLevel = "Moderate. Schedule for attention.";
  }

  return {
    ticketAge,
    urgencyScore,
    urgencyLevel,
  };
};

/**
 * Create a new support ticket
 *
 * Automatically assigns:
 * - A unique incremental ID
 * - Default status of "open"
 *
 * @param data Ticket creation data
 * @returns Newly created ticket
 */
export const createTicket = (data: {
  title: string;
  description: string;
  priority: Ticket["priority"];
  createdAt: Date;
}): Ticket => {
  const newId =
    tickets.length > 0 ? tickets[tickets.length - 1].id + 1 : 1;

  const newTicket: Ticket = {
    id: newId,
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: "open",
    createdAt: data.createdAt,
  };

  tickets.push(newTicket);

  return newTicket;
};

/**
 * Update an existing ticket
 *
 * Only priority and status can be updated
 *
 * @param id Ticket ID
 * @param updates Fields to update
 * @returns Updated ticket or undefined if not found
 */
export const updateTicket = (
  id: number,
  updates: {
    priority?: Ticket["priority"];
    status?: Ticket["status"];
  }
): Ticket | undefined => {
  const index = tickets.findIndex((ticket) => ticket.id === id);

  if (index === -1) {
    return undefined;
  }

  tickets[index] = {
    ...tickets[index],
    ...updates,
  };

  return structuredClone(tickets[index]);
};

/**
 * Delete a ticket by ID
 *
 * @param id Ticket ID
 * @returns true if deleted, false if not found
 */
export const deleteTicket = (id: number): boolean => {
  const index = tickets.findIndex((ticket) => ticket.id === id);

  if (index === -1) {
    return false;
  }

  tickets.splice(index, 1);
  return true;
};