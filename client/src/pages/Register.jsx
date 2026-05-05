import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, User, Hash, BookOpen, GraduationCap, Loader2 } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        regNo: '',
        dept: '',
        year: '1st Year'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!formData.email.endsWith('@srmist.edu.in')) {
            setError('Please use a valid SRMIST email address (@srmist.edu.in)');
            return;
        }

        setLoading(true);
        try {
            await register(formData);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2 bg-srm-blue p-12 text-white flex flex-col justify-center">
                    <h2 className="text-4xl font-bold mb-6">Join SellBuddy</h2>
                    <p className="text-blue-100 text-lg mb-8">
                        The exclusive campus marketplace for SRMIST students. Buy, sell, or rent with ease.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-lg"><User size={20} /></div>
                            <span>Verified Students Only</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-lg"><ShoppingBag size={20} /></div>
                            <span>Zero Listing Fees</span>
                        </div>
                    </div>
                </div>

                <div className="md:w-1/2 p-10">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Create Account</h3>
                    
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-6 text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <User size={16} />
                                    </span>
                                    <input name="name" type="text" required onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none" placeholder="Joe Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Reg No</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <Hash size={16} />
                                    </span>
                                    <input name="regNo" type="text" required onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none" placeholder="RA21..." />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">SRMIST Email</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                    <Mail size={16} />
                                </span>
                                <input name="email" type="email" required onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none" placeholder="name@srmist.edu.in" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Department</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <BookOpen size={16} />
                                    </span>
                                    <input name="dept" type="text" required onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none" placeholder="CSEC" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Year</label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                        <GraduationCap size={16} />
                                    </span>
                                    <select name="year" onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none appearance-none bg-white">
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                        <option>4th Year</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Password</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                    <Lock size={16} />
                                </span>
                                <input name="password" type="password" required onChange={handleChange} className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-srm-blue focus:outline-none" placeholder="••••••••" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-srm-blue hover:bg-blue-800 transition-all shadow-lg active:scale-95 disabled:opacity-70 mt-6"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : 'Register'}
                        </button>

                        <div className="text-center text-xs pt-4">
                            <span className="text-gray-500">Already have an account? </span>
                            <Link to="/login" className="font-bold text-srm-blue hover:underline">Log in</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
