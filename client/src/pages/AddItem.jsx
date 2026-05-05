import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createItem, fetchItem, updateItem, uploadImage } from '../api';
import { AuthContext } from '../context/AuthContext';
import { 
    Plus, Package, Tag, FileText, IndianRupee, MapPin, 
    Image as ImageIcon, Loader2, ArrowLeft, Check, AlertCircle 
} from 'lucide-react';

const ItemForm = () => {
    const { id } = useParams(); // For Edit mode
    const isEdit = !!id;
    
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        category: 'Books',
        description: '',
        condition: 'Good',
        price: '',
        type: 'Sell',
        imageUrl: '',
        location: ''
    });

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEdit);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            const getItem = async () => {
                try {
                    const { data } = await fetchItem(id);
                    if (data.seller.id !== user.id && user.role !== 'admin') {
                        return navigate('/');
                    }
                    setFormData(data);
                } catch (err) {
                    console.error(err);
                } finally {
                    setFetching(false);
                }
            };
            getItem();
        }
    }, [id, isEdit, user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            let finalImageUrl = formData.imageUrl;

            // Upload image if a new one is selected
            if (file) {
                const uploadData = new FormData();
                uploadData.append('image', file);
                const { data } = await uploadImage(uploadData);
                finalImageUrl = data.url;
            }

            if (!finalImageUrl) {
                throw new Error('Please upload an image for the item');
            }

            if (isEdit) {
                await updateItem(id, { ...formData, imageUrl: finalImageUrl });
            } else {
                await createItem({ ...formData, imageUrl: finalImageUrl });
            }
            navigate('/profile');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="animate-spin w-12 h-12 text-srm-blue" />
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <button 
                    onClick={() => navigate(-1)} 
                    className="flex items-center gap-2 text-gray-500 hover:text-srm-blue mb-8 transition-colors group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
                </button>

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
                    {/* Left Sidebar Info */}
                    <div className="md:w-1/3 bg-srm-blue p-10 text-white">
                        <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                            <Plus size={32} />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">{isEdit ? 'Update Listing' : 'Post New Item'}</h2>
                        <p className="text-blue-100 mb-8">
                            Fill in the details to let other students see what you're {formData.type === 'Sell' ? 'selling' : 'renting'}.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-sm font-medium">
                                <div className="bg-white/10 p-2 rounded-lg text-srm-gold"><Check size={18} /></div>
                                <span>High visibility to all SRMIST branches</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm font-medium">
                                <div className="bg-white/10 p-2 rounded-lg text-srm-gold"><Check size={18} /></div>
                                <span>Direct contact via internal messaging</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="md:w-2/3 p-10">
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 flex items-center gap-3 text-red-700">
                                <AlertCircle size={20} />
                                <span className="text-sm font-medium">{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Item Name</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                            <Package size={18} />
                                        </span>
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all"
                                            placeholder="What are you selling?"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Category</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                            <Tag size={18} />
                                        </span>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all appearance-none bg-white"
                                        >
                                            <option>Books</option>
                                            <option>Electronics</option>
                                            <option>Cycles</option>
                                            <option>Calculators</option>
                                            <option>Lab Equipment</option>
                                            <option>Clothing</option>
                                            <option>Others</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
                                <div className="relative">
                                    <span className="absolute top-3 left-3 text-gray-400">
                                        <FileText size={18} />
                                    </span>
                                    <textarea
                                        name="description"
                                        required
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="3"
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all"
                                        placeholder="Briefly describe the item's condition, features, etc."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Price (₹)</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 font-bold">
                                            ₹
                                        </span>
                                        <input
                                            name="price"
                                            type="number"
                                            required
                                            value={formData.price}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all"
                                            placeholder="500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Type</label>
                                    <div className="flex gap-4">
                                        {['Sell', 'Rent'].map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => setFormData({...formData, type: t})}
                                                className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${formData.type === t ? 'bg-srm-blue text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Condition</label>
                                    <select
                                        name="condition"
                                        value={formData.condition}
                                        onChange={handleChange}
                                        className="block w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all bg-white"
                                    >
                                        <option>New</option>
                                        <option>Like New</option>
                                        <option>Good</option>
                                        <option>Fair</option>
                                        <option>Poor</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Location</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                            <MapPin size={18} />
                                        </span>
                                        <input
                                            name="location"
                                            type="text"
                                            required
                                            value={formData.location}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-srm-blue transition-all"
                                            placeholder="e.g. Kaari Hostel, Block 4"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Item Image</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 hover:border-srm-blue transition-colors relative group">
                                    <input 
                                        type="file" 
                                        className="absolute inset-0 opacity-0 cursor-pointer" 
                                        onChange={handleFileChange}
                                        accept="image/*"
                                    />
                                    <div className="flex flex-col items-center justify-center text-gray-400 space-y-2">
                                        <div className="p-3 bg-gray-50 rounded-full group-hover:text-srm-blue transition-colors">
                                            <ImageIcon size={32} />
                                        </div>
                                        <span className="font-medium">{file ? file.name : (isEdit ? 'Upload new image (optional)' : 'Upload item image')}</span>
                                        <span className="text-xs">PNG, JPG up to 10MB</span>
                                    </div>
                                    {formData.imageUrl && !file && (
                                        <div className="mt-4 flex justify-center">
                                            <img src={formData.imageUrl} className="h-20 w-20 object-cover rounded-lg" alt="Preview" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-srm-blue text-white font-black py-4 rounded-2xl shadow-xl hover:bg-blue-800 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 mt-8"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        {isEdit ? 'Save Changes' : 'Post Marketplace Listing'}
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemForm;
