import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-[#33415c] text-white'>
            <div className='mycontainer flex justify-between items-center px-4 py-5 h-14'>
                <div className='logo font-bold text-xl'>
                <span className='text-[#778da9]'>&lt;</span>
                        Pass
                        <span className='text-[#778da9]'>OP/&gt;</span>
                    </div>
                

                <button className="flex items-center justify-center bg-[#556789] hover:bg-[#405a8a] text-white font-bold py-2 px-4 rounded transition duration-300">
  <img className="w-6 h-6 mr-2 invert" src="icons/social.png" alt="GitHub Logo" />
  <span>GitHub</span>
</button>

            </div>
        </nav>
    )
}

export default Navbar
