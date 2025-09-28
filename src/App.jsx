import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import TicketCard from "./components/TicketCard";
import TaskStatus from "./components/TaskStatus";
import Footer from "./components/Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setTickets(data));
  }, []);

  const handleAddToProgress = (ticket) => {
    if (!inProgress.find((t) => t.id === ticket.id)) {
      setInProgress([...inProgress, ticket]);
      toast.info(`${ticket.title} moved to In Progress`);
    }
  };

  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter((t) => t.id !== ticket.id));
    setResolved([...resolved, ticket]);
    setTickets(tickets.filter((t) => t.id !== ticket.id));
    toast.success(`${ticket.title} marked as Resolved`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar></Navbar>
      <div className="mx-4 md:mx-10 m-auto">
        <Banner inProgressCount={inProgress.length}
          resolvedCount={resolved.length}></Banner>
        <div className="">
          <h2 className="text-2xl font-bold">Customer Tickets</h2>
          <div className="grid md:grid-cols-3 gap-12 py-8">
            <div className="md:col-span-2 grid lg:grid-cols-2 grid-cols-1 gap-6">
              {tickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket}
                  onClick={() => handleAddToProgress(ticket)}>
                </TicketCard>
              ))}
            </div>
            <div>
              <TaskStatus tasks={inProgress} onComplete={handleComplete} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
