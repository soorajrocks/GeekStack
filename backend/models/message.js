const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  conversationId: String,
  senderId: String,
  receiverId: String,
  message: String,
  fileUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Message", messageSchema);