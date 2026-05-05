import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShoppingBag, User, LogOut, Menu, X, PlusCircle, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-srm-blue p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                            <ShoppingBag className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-srm-blue uppercase">
                            Sell<span className="text-srm-gold">Buddy</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-slate-600 hover:text-srm-blue font-medium transition-colors">Home</Link>
                        {user ? (
                            <>
                                <Link to="/add-item" className="flex items-center space-x-1 btn-primary py-2 px-5">
                                    <PlusCircle size={18} />
                                    <span>Sell Item</span>
                                </Link>
                                <Link to="/profile" className="flex items-center space-x-1 text-slate-600 hover:text-srm-blue transition-colors">
                                    <User size={18} />
                                    <span>Profile</span>
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-srm-gold hover:text-srm-blue flex items-center space-x-1 transition-colors">
                                        <Shield size={18} />
                                        <span>Admin</span>
                                    </Link>
                                )}
                                <button 
                                    onClick={handleLogout}
                                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut size={20} />
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-slate-600 hover:text-srm-blue font-medium">Login</Link>
                                <Link to="/register" className="btn-gold">Join Now</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4">
                            <Link to="/" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-600">Home</Link>
                            {user ? (
                                <>
                                    <Link to="/add-item" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-srm-blue">Sell Item</Link>
                                    <Link to="/profile" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-600">Profile</Link>
                                    {user.role === 'admin' && (
                                        <Link to="/admin" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-srm-gold">Admin Panel</Link>
                                    )}
                                    <button onClick={handleLogout} className="block text-lg font-medium text-red-500">Logout</button>
                                </>
                            ) : (
                                <div className="space-y-3">
                                    <Link to="/login" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-600">Login</Link>
                                    <Link to="/register" onClick={() => setIsOpen(false)} className="block text-center btn-gold w-full">Join Now</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
