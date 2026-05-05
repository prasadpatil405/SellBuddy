import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, MapPin, Calendar, ArrowUpRight } from 'lucide-react';

const ItemCard = ({ item }) => {
    return (
        <Link to={`/items/${item.id}`} className="group card-premium h-full flex flex-col">
            <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                        item.type === 'Sell' ? 'bg-srm-blue text-white' : 'bg-srm-gold text-srm-blue'
                    }`}>
                        {item.type === 'Sell' ? 'For Sale' : 'To Rent'}
                    </span>
                </div>
                
                {/* Overlay link icon */}
                <div className="absolute inset-0 bg-srm-blue/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white p-3 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <ArrowUpRight className="text-srm-blue" size={24} />
                    </div>
                </div>
            </div>
            
            <div className="p-5 flex-grow">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-srm-blue uppercase tracking-widest bg-srm-blue/5 px-2 py-0.5 rounded">
                        {item.category}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center">
                        <Calendar size={12} className="mr-1" />
                        {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 mb-2 truncate group-hover:text-srm-blue transition-colors">
                    {item.name}
                </h3>
                
                <div className="flex items-center text-slate-500 text-sm mb-4">
                    <MapPin size={14} className="mr-1 text-slate-400" />
                    <span className="truncate">{item.location}</span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex items-baseline">
                        <span className="text-sm font-bold text-srm-blue mr-0.5 font-sans">₹</span>
                        <span className="text-2xl font-black text-srm-blue">{item.price}</span>
                        {item.type === 'Rent' && <span className="text-xs text-slate-400 ml-1">/day</span>}
                    </div>
                    {item.seller && (
                        <div className="text-[10px] text-right">
                            <span className="block text-slate-400 uppercase tracking-tighter">Seller</span>
                            <span className="font-bold text-slate-700">{item.seller.name}</span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ItemCard;
