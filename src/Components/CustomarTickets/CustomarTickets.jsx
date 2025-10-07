import React from 'react';
import icon from '../../assets/icon.png';

const CustomarTickets = ({ ticketsData, onTicketClick }) => {
  if (!ticketsData || ticketsData.length === 0) {
    return <div>No tickets found.</div>;
  }
 
  return (
    <div className="flex-2 w-full lg:w-1/2">
      <h2 className="text-2xl font-bold mb-6">Customer Tickets</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ticketsData.map((ticket) => (
          <div 
            className="shadow-lg p-4 rounded-md cursor-pointer" 
            key={ticket.id} 
            onClick={() => onTicketClick(ticket)}
          >
            <div className="flex text-sm font-bold justify-between mb-2">
              <h3 className="text-[#001931]">{ticket.title}</h3>
              <button className="flex items-center bg-gradient-to-b from-[#02A53B] to-[#02A53B] rounded-full px-3 py-1 text-[#B9F8CF] gap-2">
                <div className="bg-green-900 w-3 h-3 rounded-full"></div>
                {ticket.status}
              </button>
            </div>
            <p className="text-[#627382] text-sm items-center">{ticket.description}</p>
            <div className="flex justify-between text-sm text-[#627382] items-center mt-4">
              <p>{ticket.ticketId}</p>
              <p className="text-[#02A53B]">{ticket.priority}</p>
              <p>{ticket.customer}</p>
              <p className="flex items-center gap-1">
                <img src={icon} alt="" className="w-4 h-4" />
                {ticket.createdAt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomarTickets;