import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Event',
            required: true,
        },
        outcome: {
            type: String,
            enum: ['YES', 'NO'],
            required: true,
        },
        side: {
            type: String,
            enum: ['BUY', 'SELL'],
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 1,
            max: 100
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
    
        remainingQuantity: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ['OPEN', 'PARTIAL', 'FILLED', 'CANCELLED'],
            default: 'OPEN',
        }
    },
    {
        timestamps: true 
    }
);

const Order = mongoose.model('Order', orderSchema);

export default Order;