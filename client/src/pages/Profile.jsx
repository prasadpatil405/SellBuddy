import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { fetchProfile, fetchUserItems, deleteItem } from '../api';
import { AuthContext } from '../context/AuthContext';
import { 
    User as UserIcon, Mail, Hash, BookOpen, GraduationCap, 
    Edit, Trash2, PlusCircle, Package, MessageSquare, Loader2, ExternalLink
} from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            try {
                const [profileRes, itemsRes] = await Promise.all([
                    fetchProfile(),
                    fetchUserItems()
                ]);
                setProfile(profileRes.data);
                setItems(itemsRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this listing?')) {
            try {
                await deleteItem(id);
                setItems(items.filter(i => i.id !== id));
            } catch (err) {
                alert('Failed to delete item');
            }
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="animate-spin w-12 h-12 text-srm-blue" />
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                            <div className="h-24 bg-srm-blue relative">
                                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                                    <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg border-4 border-white overflow-hidden">
                                        <div className="w-full h-full bg-srm-gold flex items-center justify-center text-white">
                                            <UserIcon size={48} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-16 pb-8 px-8 text-center border-b border-gray-50">
                                <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                                <p className="text-sm font-medium text-srm-blue bg-blue-50 inline-block px-3 py-1 rounded-full mt-2">
                                    {profile.role.toUpperCase()}
                                </p>
                            </div>
                            <div className="p-8 space-y-4">
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="text-gray-400 bg-gray-100 p-2 rounded-lg"><Mail size={16} /></div>
                                    <div>
                                        <p className="text-gray-400 text-xs font-bold uppercase">Email</p>
                                        <p className="text-gray-900 line-clamp-1">{profile.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="text-gray-400 bg-gray-100 p-2 rounded-lg"><Hash size={16} /></div>
                                    <div>
                                        <p className="text-gray-400 text-xs font-bold uppercase">Reg Number</p>
                                        <p className="text-gray-900">{profile.regNo}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="text-gray-400 bg-gray-100 p-2 rounded-lg"><BookOpen size={16} /></div>
                                    <div>
                                        <p className="text-gray-400 text-xs font-bold uppercase">Department</p>
                                        <p className="text-gray-900">{profile.dept}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <div className="text-gray-400 bg-gray-100 p-2 rounded-lg"><GraduationCap size={16} /></div>
                                    <div>
                                        <p className="text-gray-400 text-xs font-bold uppercase">Year of Study</p>
                                        <p className="text-gray-900">{profile.year}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex items-center justify-between group cursor-pointer hover:bg-srm-blue transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-srm-blue/10 group-hover:bg-white/20 rounded-2xl text-srm-blue group-hover:text-white">
                                    <MessageSquare size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 group-hover:text-white">Messages</p>
                                    <p className="text-xs text-gray-400 group-hover:text-blue-100">Check seller inquiries</p>
                                </div>
                            </div>
                            <ExternalLink size={20} className="text-gray-300 group-hover:text-white" />
                        </div>
                    </div>

                    {/* My Listings Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-2xl font-extrabold text-gray-900 flex items-center gap-3">
                                <Package className="text-srm-blue" /> My Listings
                            </h3>
                            <Link 
                                to="/add-item" 
                                className="flex items-center gap-2 bg-srm-gold text-srm-blue font-bold px-4 py-2 rounded-xl shadow-md hover:bg-yellow-500 transition-all active:scale-95 text-sm"
                            >
                                <PlusCircle size={18} /> New Listing
                            </Link>
                        </div>

                        {items.length === 0 ? (
                            <div className="bg-white p-20 rounded-3xl border-2 border-dashed border-gray-200 text-center shadow-sm">
                                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                                <h4 className="text-xl font-bold text-gray-900">No items listed yet</h4>
                                <p className="text-gray-500 mt-2 mb-6 text-sm">Start selling items you no longer need.</p>
                                <Link 
                                    to="/add-item" 
                                    className="inline-block bg-srm-blue text-white px-8 py-3 rounded-xl font-black shadow-lg hover:bg-blue-800 transition-all"
                                >
                                    Create First Listing
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {items.map((item) => (
                                    <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group">
                                        <div className="h-40 relative">
                                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                                                <Link 
                                                    to={`/edit-item/${item.id}`}
                                                    className="p-3 bg-white text-srm-blue rounded-full hover:scale-110 transition-transform shadow-lg"
                                                >
                                                    <Edit size={20} />
                                                </Link>
                                                <button 
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-lg"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                            <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-[10px] font-black text-srm-blue shadow-sm">
                                                {item.status.toUpperCase()}
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-bold text-gray-900 text-lg line-clamp-1">{item.name}</h4>
                                                <span className="text-srm-blue font-black text-lg">₹{item.price}</span>
                                            </div>
                                            <p className="text-gray-400 text-xs line-clamp-2">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
