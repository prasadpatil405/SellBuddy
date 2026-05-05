import React, { useState, useEffect, useContext } from 'react';
import { fetchItems, fetchAllUsers, deleteItem, deleteUser } from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
    Users, Package, ShieldAlert, Trash2, Search, 
    ExternalLink, AlertTriangle, ShieldCheck, Loader2
} from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('items'); // 'items' or 'users'

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const getData = async () => {
            try {
                const [itemsRes, usersRes] = await Promise.all([
                    fetchItems({}), 
                    fetchAllUsers()
                ]);
                setItems(itemsRes.data);
                setUsers(usersRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [user, navigate]);

    const handleItemAction = async (id) => {
        if (window.confirm('ADMIN ACTION: Delete this listing?')) {
            try {
                await deleteItem(id);
                setItems(items.filter(i => i.id !== id));
            } catch (err) {
                alert('Action failed');
            }
        }
    };

    const handleUserAction = async (id) => {
        if (window.confirm('ADMIN ACTION: Delete this user and all their listings? This cannot be undone.')) {
            try {
                await deleteUser(id);
                setUsers(users.filter(u => u.id !== id));
                // Refresh items as well
                const { data } = await fetchItems({});
                setItems(data);
            } catch (err) {
                alert('Action failed');
            }
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="animate-spin w-12 h-12 text-srm-blue" />
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <div className="bg-red-600 text-white py-12 mb-10 shadow-lg relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
                            <ShieldAlert size={40} className="text-yellow-400" /> Admin Command Center
                        </h1>
                        <p className="text-red-100 font-medium">Moderate campus listings and manage student accounts</p>
                    </div>
                    <div className="flex bg-white/20 p-1.5 rounded-2xl backdrop-blur-md">
                        <button 
                            onClick={() => setActiveTab('items')}
                            className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${activeTab === 'items' ? 'bg-white text-red-600 shadow-xl' : 'text-white hover:bg-white/10'}`}
                        >
                            <Package size={20} /> Listings ({items.length})
                        </button>
                        <button 
                            onClick={() => setActiveTab('users')}
                            className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${activeTab === 'users' ? 'bg-white text-red-600 shadow-xl' : 'text-white hover:bg-white/10'}`}
                        >
                            <Users size={20} /> Users ({users.length})
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-32 -mt-32 rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {activeTab === 'items' ? (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                <Package className="text-red-600" /> Active Listings
                            </h2>
                            <div className="text-sm text-gray-500 font-medium bg-white px-4 py-2 rounded-lg border border-gray-200">
                                Global Moderation Mode
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.map((item) => (
                                <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden flex flex-col group hover:border-red-200 transition-all">
                                    <div className="h-48 relative overflow-hidden">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black text-red-600 shadow-lg">
                                            {item.category.toUpperCase()}
                                        </div>
                                        <div className="absolute top-4 right-4 flex gap-2">
                                            <button 
                                                onClick={() => handleItemAction(item.id)}
                                                className="p-3 bg-red-600 text-white rounded-2xl shadow-xl hover:bg-red-700 transition-colors"
                                                title="Delete Listing"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-gray-900 text-xl truncate pr-4">{item.name}</h4>
                                            <span className="text-red-600 font-black text-lg">₹{item.price}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                                            <Users size={14} /> 
                                            <span>Seller: <span className="text-gray-700 font-medium">{item.seller?.name || 'Unknown'}</span></span>
                                        </div>
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${item.status === 'Available' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                                                {item.status.toUpperCase()}
                                            </span>
                                            <a href={`/item/${item.id}`} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-gray-400 hover:text-red-600 flex items-center gap-1">
                                                View Live <ExternalLink size={12} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                <Users className="text-red-600" /> Student Accounts
                            </h2>
                            <p className="text-sm text-red-500 font-bold flex items-center gap-1">
                                <AlertTriangle size={16} /> Extreme Caution Required
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Student</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Registration</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Department</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {users.map((u) => (
                                        <tr key={u.id} className="hover:bg-red-50/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-bold text-gray-400">
                                                        {u.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 flex items-center gap-2">
                                                            {u.name} {u.role === 'admin' && <ShieldCheck size={14} className="text-red-500" />}
                                                        </p>
                                                        <p className="text-xs text-gray-400">{u.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600">{u.regNo}</td>
                                            <td className="px-6 py-4">
                                                <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase">
                                                    {u.dept} ({u.year})
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {u.id !== user.id && u.role !== 'admin' && (
                                                    <button 
                                                        onClick={() => handleUserAction(u.id)}
                                                        className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-xl transition-colors"
                                                        title="Delete User"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
