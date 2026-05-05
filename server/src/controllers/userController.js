const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id }
        });

        if (user) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                regNo: user.regNo,
                dept: user.dept,
                year: user.year,
                role: user.role
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id }
        });

        if (user) {
            let updateData = {
                name: req.body.name || user.name,
                dept: req.body.dept || user.dept,
                year: req.body.year || user.year
            };

            if (req.body.password) {
                updateData.password = await bcrypt.hash(req.body.password, 10);
            }

            const updatedUser = await prisma.user.update({
                where: { id: req.user.id },
                data: updateData
            });

            res.json({
                _id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                regNo: updatedUser.regNo,
                dept: updatedUser.dept,
                year: updatedUser.year,
                role: updatedUser.role
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get items posted by user
// @route   GET /api/users/items
// @access  Private
const getUserItems = async (req, res) => {
    try {
        const items = await prisma.item.findMany({
            where: { sellerId: req.user.id }
        });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                regNo: true,
                dept: true,
                year: true,
                role: true,
                createdAt: true
            }
        });
        
        // Map id to _id for frontend compatibility
        const formattedUsers = users.map(u => ({ ...u, _id: u.id }));
        res.json(formattedUsers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete user and their items (Admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id }
        });

        if (user) {
            if (user.role === 'admin') {
                return res.status(400).json({ message: 'Cannot delete admin user' });
            }
            
            // Prisma will handle dependent item deletion if onDelete: Cascade is set in schema
            await prisma.user.delete({
                where: { id: req.params.id }
            });
            res.json({ message: 'User and their items removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getUserProfile,
    updateUserProfile,
    getUserItems,
    getUsers,
    deleteUser
};
