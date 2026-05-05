import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ItemDetail from './pages/ItemDetail';
import AddItem from './pages/AddItem';
import AdminDashboard from './pages/AdminDashboard';
import ErrorBoundary from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

const AppContent = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="animate-spin w-12 h-12 text-srm-blue" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                    <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
                    
                    {/* Protected Routes */}
                    <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
                    <Route path="/add-item" element={user ? <AddItem /> : <Navigate to="/login" />} />
                    <Route path="/edit-item/:id" element={user ? <AddItem /> : <Navigate to="/login" />} />
                    <Route path="/item/:id" element={<ItemDetail />} />

                    {/* Admin Routes */}
                    <Route 
                        path="/admin" 
                        element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} 
                    />

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>

            <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-gray-400 font-bold mb-2">SellBuddy Marketplace</p>
                    <p className="text-gray-300 text-xs">Exclusively for SRM Institute of Science and Technology students.</p>
                    <div className="flex justify-center gap-6 mt-6">
                        <span className="h-2 w-2 rounded-full bg-srm-blue"></span>
                        <span className="h-2 w-2 rounded-full bg-srm-gold"></span>
                        <span className="h-2 w-2 rounded-full bg-srm-blue"></span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const App = () => (
    <ErrorBoundary>
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    </ErrorBoundary>
);

export default App;
