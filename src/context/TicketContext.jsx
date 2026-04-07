import React, { createContext, useContext, useState, useMemo } from "react";
import {
  tickets as initialTickets,
  linkedTickets as initialLinkedTickets,
  views as initialViews,
} from "../data/mockData";

const TicketContext = createContext();

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets);
  const [linkedTickets, setLinkedTickets] = useState(initialLinkedTickets);

  const [views, setViews] = useState(initialViews);
  const [activeView, setActiveView] = useState("my-tickets");

  const [activeTicketId, setActiveTicketId] = useState("OPS-102");

  const [isKBFlyoutOpen, setIsKBFlyoutOpen] = useState(false);
  const [isLinkedExpanded, setIsLinkedExpanded] = useState(false);
  const [isMobileThreadOpen, setIsMobileThreadOpen] = useState(false);
  const [isDetailPanelOpen, setIsDetailPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredTickets = useMemo(() => {
    switch (activeView) {
      case "my-tickets":
        return tickets.filter((t) => t.assignee === "Allie Harmon");
      case "past-due":
        return tickets.filter((t) => t.status === "Past Due");
      case "high-priority":
        return tickets.filter((t) => t.priority === "High");
      case "unassigned":
        return tickets.filter((t) => t.assignee === "Unassigned");
      case "all-tickets":
      default:
        return tickets;
    }
  }, [tickets, activeView]);

  const currentTicket = useMemo(() => {
    return tickets.find((t) => t.id === activeTicketId) || null;
  }, [activeTicketId, tickets]);

  const handleTicketSelect = (id) => {
    setActiveTicketId(id);
    setIsMobileThreadOpen(true);
  };

  const addMessage = (ticketId, messageBody) => {
    setTickets((prevTickets) =>
      prevTickets.map((t) => {
        if (t.id === ticketId) {
          const newMessage = {
            sender: "Allie Harmon",
            to: t.reporter + " <reporter@company.com>",
            date: new Date().toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "numeric",
              minute: "numeric",
              hour12: true,
            }),
            body: messageBody,
            attachments: [],
          };
          return { ...t, messages: [...t.messages, newMessage] };
        }
        return t;
      }),
    );
  };

  const updateTicket = (ticketId, updates) => {
    setTickets((prevTickets) =>
      prevTickets.map((t) => (t.id === ticketId ? { ...t, ...updates } : t)),
    );
  };

  const value = {
    tickets,
    setTickets,
    linkedTickets,
    setLinkedTickets,
    views,
    setViews,
    activeView,
    setActiveView,
    activeTicketId,
    setActiveTicketId,
    handleTicketSelect,
    currentTicket,
    filteredTickets,
    addMessage,
    updateTicket,

    isKBFlyoutOpen,
    setIsKBFlyoutOpen,
    isLinkedExpanded,
    setIsLinkedExpanded,
    isMobileThreadOpen,
    setIsMobileThreadOpen,
    isDetailPanelOpen,
    setIsDetailPanelOpen,
    isSidebarOpen,
    setIsSidebarOpen,
  };

  return (
    <TicketContext.Provider value={value}>{children}</TicketContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTicketContext() {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTicketContext must be used within a TicketProvider");
  }
  return context;
}
