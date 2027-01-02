import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true},
    botId: {type: mongoose.Schema.Types.ObjectId, ref: "Bot", default: null},
    title: {type: TimeRanges, required: true, trim: true, maxlength: 200},
    description: {type: String, required: true, maxlength: 8000},
    status: {type: String, default: "pending"},
    executionLogs: {type: [], default: []},
    browserActivity: {type: [], default: []},
    finalResult: {type: String, default: ""},
    generatedFiles: {type: [], default: []},
    error: {type:String, default: ""},
    startedAt: {type: Date, default: null},
    completedAt: {type: Date, default: null},
    durationMs: {type: Number, default: 0}

},{timestamps: true})

export const Task = mongoose.model('Task', taskSchema)