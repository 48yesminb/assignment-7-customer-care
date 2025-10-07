import React from 'react';
import bannerImg from '../../assets/vector-1.png';

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 mx-auto items-center p-4 gap-4'>
      <div className="relative rounded-lg bg-gradient-to-b from-[#422AD5] to-[#422AD5] flex items-center justify-center overflow-hidden h-40">
        <img src={bannerImg} alt="" className='w-full h-full object-cover' />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-white mb-1">In Progress</h2>
          <div className="text-3xl font-bold text-white">{inProgressCount}</div>
        </div>
      </div>
      <div className="relative rounded-lg bg-gradient-to-b from-[#54CF68] to-[#54CF68] flex items-center justify-center overflow-hidden h-40">
        <img src={bannerImg} alt="" className='w-full h-full object-cover' />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-white mb-1">Resolved</h2>
          <div className="text-3xl font-bold text-white">{resolvedCount}</div>
        </div>
      </div>
    </div>
  );
};

export default Banner;