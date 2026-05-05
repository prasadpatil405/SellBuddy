const prisma = require('../config/prisma');

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res) => {
    const { receiver, item, content } = req.body;

    try {
        const message = await prisma.message.create({
            data: {
                senderId: req.user.id,
                receiverId: receiver,
                itemId: item,
                content
            }
        });
        res.status(201).json(message);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get user's messages
// @route   GET /api/messages
// @access  Private
const getMessages = async (req, res) => {
    try {
        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    { senderId: req.user.id },
                    { receiverId: req.user.id }
                ]
            },
            include: {
                sender: { select: { name: true } },
                receiver: { select: { name: true } },
                item: { select: { name: true } }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    sendMessage,
    getMessages
};
