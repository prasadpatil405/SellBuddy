import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchItem, sendMessage } from '../api';
import { AuthContext } from '../context/AuthContext';
import { 
    Tag, MapPin, Calendar, User, MessageCircle, ArrowLeft, 
    ChevronRight, CheckCircle, ShieldCheck, ShoppingBag, Loader2 
} from 'lucide-react';

const ItemDetail = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [msgLoading, setMsgLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [msgStatus, setMsgStatus] = useState('');

    useEffect(() => {
        const getItem = async () => {
            try {
                const { data } = await fetchItem(id);
                setItem(data);
            } catch (err) {
                console.error(err);
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        getItem();
    }, [id, navigate]);

    const handleContact = async (e) => {
        e.preventDefault();
        if (!user) return navigate('/login');
        if (!message.trim()) return;

        setMsgLoading(true);
        try {
            await sendMessage({
                receiver: item.seller.id,
                item: item.id,
                content: message
            });
            setMsgStatus('Message sent successfully!');
            setMessage('');
            setTimeout(() => setMsgStatus(''), 3000);
        } catch (err) {
            console.error(err);
            setMsgStatus('Failed to send message.');
        } finally {
            setMsgLoading(false);
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="animate-spin w-12 h-12 text-srm-blue" />
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                {/* Breadcrumbs */}
                <button 
                    onClick={() => navigate(-1)} 
                    className="flex items-center gap-2 text-gray-500 hover:text-srm-blue mb-6 transition-colors"
                >
                    <ArrowLeft size={18} /> Back to Marketplace
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Section */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden aspect-[4/3] border border-gray-100 group relative">
                            <img 
                                src={item.imageUrl} 
                                alt={item.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-6 left-6 flex gap-3">
                                <span className="bg-srm-blue text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                                    {item.category}
                                </span>
                                <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-lg ${item.type === 'Sell' ? 'bg-green-500 text-white' : 'bg-blue-400 text-white'}`}>
                                    For {item.type}
                                </span>
                            </div>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
                            <ShieldCheck className="text-srm-blue w-10 h-10 mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Secure Campus Exchange</h4>
                                <p className="text-sm text-gray-600">
                                    This item is listed by a verified SRMIST student. Always meet in public on-campus locations like the clock tower or library for safety.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{item.name}</h1>
                            <div className="flex flex-wrap gap-4 items-center mb-6">
                                <div className="text-3xl font-black text-srm-blue">
                                    ₹{item.price.toLocaleString()}
                                    {item.type === 'Rent' && <span className="text-lg text-gray-500 font-normal"> /day</span>}
                                </div>
                                <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
                                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    <CheckCircle size={16} /> {item.status}
                                </div>
                            </div>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {item.description}
                            </p>

                            <div className="grid grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
                                <div className="space-y-1">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Condition</span>
                                    <div className="flex items-center gap-2 font-bold text-gray-900">
                                        <Tag size={18} className="text-srm-gold" /> {item.condition}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</span>
                                    <div className="flex items-center gap-2 font-bold text-gray-900">
                                        <MapPin size={18} className="text-srm-gold" /> {item.location}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Listing Date</span>
                                    <div className="flex items-center gap-2 font-bold text-gray-900">
                                        <Calendar size={18} className="text-srm-gold" /> {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Seller</span>
                                    <div className="flex items-center gap-2 font-bold text-gray-900">
                                        <User size={18} className="text-srm-gold" /> {item.seller.name}
                                    </div>
                                </div>
                            </div>

                            {/* Contact Seller Form */}
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-srm-blue opacity-5 -mr-8 -mt-8 rounded-full"></div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <MessageCircle className="text-srm-blue" /> Contact Seller
                                    </h3>
                                    {user?.id === item.seller.id ? (
                                        <div className="bg-gray-50 p-4 rounded-xl text-center text-gray-500 font-medium">
                                            This is your listing.
                                        </div>
                                    ) : (
                                        <form onSubmit={handleContact} className="space-y-4">
                                            <textarea 
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-srm-blue transition-all"
                                                placeholder={`Hi ${item.seller.name}, I'm interested in this ${item.type === 'Sell' ? 'item' : 'rent'}...`}
                                                rows="3"
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                required
                                            ></textarea>
                                            <button 
                                                className="w-full bg-srm-blue text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-800 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70"
                                                disabled={msgLoading}
                                            >
                                                {msgLoading ? <Loader2 className="animate-spin" /> : (
                                                    <>
                                                        Send Message <ChevronRight size={20} />
                                                    </>
                                                )}
                                            </button>
                                            {msgStatus && (
                                                <p className={`text-center text-sm font-bold ${msgStatus.includes('success') ? 'text-green-600' : 'text-red-500'}`}>
                                                    {msgStatus}
                                                </p>
                                            )}
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;
