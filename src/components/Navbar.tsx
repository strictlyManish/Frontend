import { MenuIcon, XIcon } from 'lucide-react';
import { PrimaryButton } from './Buttons';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate()

    return (
        <motion.nav className='fixed top-5 left-0 right-0 z-50 px-4'
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
        >
            <div className='max-w-6xl mx-auto flex items-center justify-between bg-black/20 backdrop-blur-md border border-white/4 rounded-2xl p-3'>
                <a href='/#'>
                    <img src='/logo.svg' alt="logo" className="h-8" />
                </a>

                <div className='hidden md:flex items-center gap-8 text-sm font-medium text-gray-300'>
                    <Link to="/" className='hover:text-white transition'>
                        Home
                    </Link>
                    <Link to="/generate" className='hover:text-white transition'>
                        Generate
                    </Link>
                    <Link to="/my-generation" className='hover:text-white transition'>
                        My Generation
                    </Link>
                    <Link to="#" className='hover:text-white transition'>
                        Contact
                    </Link>

                </div>

                <div className='hidden md:flex items-center gap-3'>

                    <PrimaryButton onClick={()=>navigate("/login")} className='max-sm:text-xs hidden sm:inline-block'>Get Started</PrimaryButton>
                </div>

                <button onClick={() => setIsOpen(!isOpen)} className='md:hidden'>
                    <MenuIcon className='size-6' />
                </button>
            </div>
            <div className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 bg-black/40 backdrop-blur-md z-50 transition-all duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <Link onClick={() => setIsOpen(false)} to="/" className='hover:text-white transition'>
                        Home
                    </Link>
                    <Link onClick={() => setIsOpen(false)} to="/generate">
                        Generate
                    </Link>
                    <Link onClick={() => setIsOpen(false)} to="/my-generation">
                        My Generation
                    </Link>
                    <Link onClick={() => setIsOpen(false)} to="#">
                        Contact
                    </Link>
                    <Link onClick={() => setIsOpen(false)} to="/login">
                        Login
                    </Link>

                <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-md bg-white p-2 text-gray-800 ring-white active:ring-2"
                >
                    <XIcon />
                </button>
            </div>
        </motion.nav>
    );
};