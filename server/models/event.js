import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'An event must have a title'],
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ['Crypto', 'Politics', 'Sports', 'Pop Culture', 'Other'],
            default: 'Other'
        },
        outcomes: {
            type: [String],
            default: ['YES', 'NO'], 
        },
        status: {
            type: String,
            enum: ['OPEN', 'CLOSED', 'RESOLVED'],
            default: 'OPEN',
        },
        endDate: {
            type: Date,
            required: true,
        },
        winningOutcome: {
            type: String,
            enum: ['YES', 'NO'],
           
        },
        totalVolume: {
            type: Number,
            default: 0,
        },
       
    },
    { 
        timestamps: true 
    }
);

const Event = mongoose.model('Event', eventSchema);

export default Event;