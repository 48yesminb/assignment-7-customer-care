import React from 'react';
import linkImg from '../../assets/link.png'
import inImg from '../../assets/in.png'
import facebookImg from '../../assets/Group.png'
import vactorImg from '../../assets/Vector.png'

const Footer = () => {
  return (
    <footer className="bg-black text-white p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
      <nav className='flex flex-col items-start'>
        <h2 className='font-bold text-white mb-2'>CS — Ticket System</h2>
        <p className='text-[#A1A1AA] text-sm'>This project is a React-based <br />Customer Support  Zone <br />designed to display customer<br /> tickets, track progress, and <br />mark them as resolved.</p>
      </nav>
      <nav className='text-[#A1A1AA]'>
        <h6 className="footer-title text-white">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Our Mission</a>
        <a className="link link-hover">Contact Saled</a>
      </nav>
      <nav className='text-[#A1A1AA]'>
        <h6 className="footer-title text-white">Services</h6>
        <a className="link link-hover">Products & Services</a>
        <a className="link link-hover">Customer Stories</a>
        <a className="link link-hover">Download Apps</a>
      </nav>
      <nav className='text-[#A1A1AA]'>
        <h6 className="footer-title text-white">Information</h6>
        <a className="link link-hover">Privacy policy</a>
        <a className="link link-hover">Terms & Conditions</a>
        <a className="link link-hover">Join Us</a>
      </nav>
      <nav>
        <ul className='text-[#A1A1AA]'>
          <h6 className='footer-title text-white'>Social links</h6>
          <li><a className='flex link link-hover items-center gap-2' href=""><img src={linkImg} alt="link icon" style={{ width: '16px', height: '20px' }}/>@CS — Ticket System</a></li>
          <li><a className='flex link link-hover items-center gap-2' href=""><img src={inImg} alt="in icon" style={{ width: '16px', height: '20px' }} />@CS — Ticket System</a></li>
          <li><a className='flex link link-hover items-center gap-2' href=""><img src={facebookImg} alt="facebook icon" style={{ width: '16px', height: '20px' }} />@CS — Ticket System</a></li>
          <li><a className='flex link link-hover items-center gap-2' href=""><img src={vactorImg} alt="vector icon" style={{ width: '16px', height: '20px' }} />support@cst.com</a></li>
        </ul>
      </nav>
    
      <div className="col-span-full flex justify-center mt-8">
        <p className='text-white items-center'>© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;