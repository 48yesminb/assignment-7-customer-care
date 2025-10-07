import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './Components/Navbar/Navbar.jsx';
import Footer from './Components/Footer/Footer.jsx';
import Banner from './Components/Banner/Banner.jsx';
import CustomarTickets from './Components/CustomarTickets/CustomarTickets.jsx';
import TaskStatus from './Components/TaskStatus/TaskStatus.jsx';

function App() {
  const [tickets, setTickets] = useState([]);
  const [inProgressTasks, setInProgressTasks] = useState([]);
  const [resolvedTasks, setResolvedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await fetch("/tickets.json");
        const data = await res.json();
        setTickets(data);
      } catch (error) {
        console.error("Failed to fetch tickets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const handleTicketClick = (ticket) => {
    if (ticket.status === "Open") {
      toast.success("Successfully Added In Progress Task", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });

      setTickets(prevTickets =>
        prevTickets.map(t =>
          t.id === ticket.id ? { ...t, status: "In-Progress" } : t
        )
      );
      
      setInProgressTasks(prevTasks => [...prevTasks, ticket]);
    }
  };

  const handleTaskResolve = (task) => {
    toast.info("Successfully Resolved Task", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      style: {
        backgroundColor: '#54CF68',
      },
    });

    setInProgressTasks(prevTasks => prevTasks.filter(t => t.id !== task.id));
    setResolvedTasks(prevTasks => [...prevTasks, task]);
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <Banner inProgressCount={inProgressTasks.length} resolvedCount={resolvedTasks.length} />
        <div className="flex flex-col lg:flex-row gap-6 mt-8">
          <CustomarTickets ticketsData={tickets} onTicketClick={handleTicketClick} />
          <TaskStatus inProgressTasks={inProgressTasks} onTaskResolve={handleTaskResolve} />
        </div>
      </div>
      <Footer />
      <ToastContainer />
    </>
  );
}

export default App;