import React, { useState, useEffect } from 'react';
import { getItems } from '../api';
import ItemCard from '../components/ItemCard';
import { Search, Filter, Sparkles, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState('');
    const [category, setCategory] = useState('All');
    const [type, setType] = useState('All');
    const [sort, setSort] = useState('newest');

    useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            try {
                const { data } = await getItems({ keyword, category, type, sort });
                setItems(data);
            } catch (error) {
                console.error(error);
            }
            setLoading(false);
        };
        fetchItems();
    }, [keyword, category, type, sort]);

    const categories = ['All', 'Books', 'Electronics', 'Cycles', 'Stationery', 'Appliances', 'Others'];

    return (
        <div className="pt-20 pb-12">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center space-x-2 bg-srm-blue/5 text-srm-blue px-4 py-1.5 rounded-full mb-6 text-sm font-semibold border border-srm-blue/10">
                            <Sparkles size={16} />
                            <span>Exclusive for SRMIST Students</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                            The Ultimate Campus <br />
                            <span className="gradient-text">Marketplace</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
                            A secure and premium platform for SRMites to buy, sell, and rent items within the campus borders. Save money, live smart.
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap justify-center gap-8 mb-12">
                            <div className="flex items-center space-x-2 text-slate-500">
                                <ShieldCheck className="text-green-500" size={20} />
                                <span className="font-medium text-slate-700">Verified Sellers</span>
                            </div>
                            <div className="flex items-center space-x-2 text-slate-500">
                                <Zap className="text-srm-gold" size={20} />
                                <span className="font-medium text-slate-700">Zero Commissions</span>
                            </div>
                            <div className="flex items-center space-x-2 text-slate-500">
                                <ShoppingBag className="text-srm-blue" size={20} />
                                <span className="font-medium text-slate-700">SRM-Exclusive</span>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="max-w-3xl mx-auto relative group">
                            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-srm-blue transition-colors">
                                <Search size={22} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for books, gadgets, or anything..."
                                className="w-full pl-14 pr-6 py-5 rounded-2xl border border-slate-200 outline-none focus:border-srm-blue shadow-xl shadow-slate-100 transition-all text-lg"
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </div>
                
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-srm-blue/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-srm-gold/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Filters Section */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12"
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center space-x-2 mr-4 bg-white p-2 rounded-lg border border-slate-100">
                            <Filter size={18} className="text-slate-400" />
                            <span className="font-bold text-slate-700">Filters:</span>
                        </div>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                                    category === cat 
                                    ? 'bg-srm-blue text-white shadow-lg shadow-srm-blue/20' 
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-srm-blue'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <select
                            className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-medium outline-none focus:border-srm-blue text-sm"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="All">Type: All</option>
                            <option value="Sell">Buy & Sell</option>
                            <option value="Rent">Rentals</option>
                        </select>

                        <select
                            className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-medium outline-none focus:border-srm-blue text-sm"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="newest">Sort: Newest</option>
                            <option value="priceLow">Price: Low to High</option>
                            <option value="priceHigh">Price: High to Low</option>
                        </select>
                    </div>
                </motion.div>

                {/* Items Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className="bg-slate-100 rounded-2xl h-80 animate-pulse"></div>
                        ))}
                    </div>
                ) : items.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="text-slate-300" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">No items found</h3>
                        <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {items.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <ItemCard item={item} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Home;
