import React from 'react';

const ElegantButton = ({label, bgcolor}) => {
  return (
    <button href="#" className={`flex overflow-hidden items-center text-sm border-[1px] border-gray-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-${bgcolor} text-white shadow hover:bg-black/90 h-9 px-4 py-2 max-w-52 whitespace-pre md:flex group relative w-full justify-center gap-2 rounded-md transition-all duration-300 ease-out hover:ring-2 hover:ring-black hover:ring-offset-2`}>
      <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40" />
      <div className="flex items-center">
        <span className=" text-white">{label}</span>
      </div>
    </button>
  );
}

export default ElegantButton;

