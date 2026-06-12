const Message = require("../models/message");

exports.sendMessage = async (req, res, next) => {
  try {
    const { conversationId, receiverId, message, fileUrl } = req.body;

    if (!conversationId || !receiverId) {
      return res.status(400).json({
        success: false,
        message: "conversationId and receiverId are required",
      });
    }

    const newMessage = new Message({
      conversationId,
      senderId: req.userId,
      receiverId,
      message: message || "",
      fileUrl: fileUrl || "",
    });

    const savedMessage = await newMessage.save();

    res.status(201).json({
      success: true,
      message: savedMessage,
    });
  } catch (err) {
    next(err);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const { conversationId } = req.params;

    if (!conversationId) {
      return res.status(400).json({
        success: false,
        message: "conversationId is required",
      });
    }

    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });

    res.json({
      success: true,
      messages,
    });
  } catch (err) {
    next(err);
  }
};
