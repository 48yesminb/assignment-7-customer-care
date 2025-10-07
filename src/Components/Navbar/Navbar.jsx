import React from 'react';

const Navbar = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-between items-center w-full px-4 py-3 bg-white shadow-sm'>
      <div className="flex-1">
        <h2 className='font-bold text-lg'>CS — Ticket System</h2>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-2 sm:mt-0">
        <ul className='flex flex-row text-[#A1A1AA] font-bold gap-4 text-sm'>
          <li><a>Home</a></li>
          <li><a>FAQ</a></li>
          <li><a>Changelog</a></li>
          <li><a>Blog</a></li>
          <li><a>Download</a></li>
          <li><a>Contact</a></li>
        </ul>
        <button className='btn bg-gradient-to-b from-[#422AD5] to-[#422AD5] text-white whitespace-nowrap px-4 py-2 rounded-md'>
          + New Ticket
        </button>
      </div>
    </div>
  );
};

export default Navbar;