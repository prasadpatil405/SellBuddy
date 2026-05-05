const prisma = require('../config/prisma');

// @desc    Get all items
// @route   GET /api/items
// @access  Public
const getItems = async (req, res) => {
    try {
        const { keyword, category, type, minPrice, maxPrice, sort } = req.query;

        let whereClause = {};

        // Search by keyword
        if (keyword) {
            whereClause.name = { contains: keyword, mode: 'insensitive' };
        }

        // Filter by category
        if (category && category !== 'All') {
            whereClause.category = category;
        }

        // Filter by type (Sell/Rent)
        if (type && type !== 'All') {
            whereClause.type = type;
        }

        // Filter by price
        if (minPrice || maxPrice) {
            whereClause.price = {};
            if (minPrice) whereClause.price.gte = Number(minPrice);
            if (maxPrice) whereClause.price.lte = Number(maxPrice);
        }

        let orderBy = { createdAt: 'desc' };
        if (sort === 'priceLow') {
            orderBy = { price: 'asc' };
        } else if (sort === 'priceHigh') {
            orderBy = { price: 'desc' };
        }

        const items = await prisma.item.findMany({
            where: whereClause,
            include: {
                seller: {
                    select: { name: true }
                }
            },
            orderBy
        });

        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Public
const getItemById = async (req, res) => {
    try {
        const item = await prisma.item.findUnique({
            where: { id: req.params.id },
            include: {
                seller: {
                    select: { id: true, name: true, email: true }
                }
            }
        });

        if (item) {
            res.json(item);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an item
// @route   POST /api/items
// @access  Private
const createItem = async (req, res) => {
    const { name, category, description, condition, price, type, imageUrl, location } = req.body;

    try {
        const item = await prisma.item.create({
            data: {
                name,
                category,
                description,
                condition,
                price: Number(price),
                type,
                imageUrl,
                location,
                sellerId: req.user.id
            }
        });
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update an item
// @route   PUT /api/items/:id
// @access  Private
const updateItem = async (req, res) => {
    try {
        const item = await prisma.item.findUnique({
            where: { id: req.params.id }
        });

        if (item) {
            if (item.sellerId !== req.user.id && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'User not authorized' });
            }

            const updatedItem = await prisma.item.update({
                where: { id: req.params.id },
                data: {
                    name: req.body.name || item.name,
                    category: req.body.category || item.category,
                    description: req.body.description || item.description,
                    condition: req.body.condition || item.condition,
                    price: req.body.price ? Number(req.body.price) : item.price,
                    type: req.body.type || item.type,
                    imageUrl: req.body.imageUrl || item.imageUrl,
                    location: req.body.location || item.location,
                    status: req.body.status || item.status
                }
            });

            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete an item
// @route   DELETE /api/items/:id
// @access  Private
const deleteItem = async (req, res) => {
    try {
        const item = await prisma.item.findUnique({
            where: { id: req.params.id }
        });

        if (item) {
            if (item.sellerId !== req.user.id && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'User not authorized' });
            }

            await prisma.item.delete({
                where: { id: req.params.id }
            });
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem
};
