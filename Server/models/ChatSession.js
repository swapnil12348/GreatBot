import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({
    role: {type: String, required: true},
    content: {type: String, required: true},
    toolCalls: {type: [], default: []},
    generatedFiles: {
        type:[{
            fileId: [type: ]
        }]
    }

})

const chatSessionSchema =  new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true},
    botId: {type: mongoose.Schema.Types.ObjectId, ref: "Bot", default: null},
    messages: {type:[], default: []}
}, {timestamps: true})


export const ChatSession = mongoose.model('ChatSession', chatSessionSchema)