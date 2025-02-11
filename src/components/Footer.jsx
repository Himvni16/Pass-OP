import React from 'react'

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#F0F4F8', padding: '20px 0', marginTop: '40px' }}> {/* Increase marginTop here */}
            <div className="footer-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span className="text-[#415A77]" style={{ marginRight: '5px' }}>&lt;</span>
                <span>Pass</span>
                <span className="text-[#415A77]" style={{ marginLeft: '5px' }}>OP/&gt;</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '10px' }}>
                Created with 
                <img src='icons/heart (3).png' alt='heart' style={{ width: '20px', height: '20px', margin: '0 5px' }} /> 
                by Himani
            </div>
        </footer>
    )
}

export default Footer
