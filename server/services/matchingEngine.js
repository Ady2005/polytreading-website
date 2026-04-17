import mongoose from 'mongoose';
import Order from '../models/order.js';
import User from '../models/user.js';
import Event from '../models/event.js';

export const matchOrder = async (orderData) => {
    const { userId, eventId, outcome, side, price, quantity } = orderData;

    if (price < 1 || price > 99) throw new Error("Price must be between 1 and 99");
    
    const event = await Event.findById(eventId);
    if (!event) throw new Error("Event does not exist");
    if (event.status !== 'OPEN') throw new Error("Trading is closed for this event");

    // 🔒 NEW STEP: ESCROW (Locking the funds upfront)
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const maxCost = price * quantity;
    const assetKey = `balance.${eventId}_${outcome}`; 

    if (side === 'BUY') {
        const currentUSD = user.balance.get('USD') || 0;
        if (currentUSD < maxCost) throw new Error(`Insufficient USD. Need ${maxCost}, have ${currentUSD}`);
        
        // 🚨 Take the cash out of their wallet IMMEDIATELY
        await User.findByIdAndUpdate(userId, { $inc: { "balance.USD": -maxCost } });
    } else {
        const currentShares = user.balance.get(`${eventId}_${outcome}`) || 0;
        if (currentShares < quantity) throw new Error(`Insufficient shares. Need ${quantity}, have ${currentShares}`);

        // 🚨 Take the shares out of their wallet IMMEDIATELY
        await User.findByIdAndUpdate(userId, { $inc: { [assetKey]: -quantity } });
    }

    try {
        let remainingQuantity = quantity; 
        let totalVolumeMatched = 0; 

        const newOrder = new Order({
            userId, eventId, outcome, side, price, quantity,
            remainingQuantity: quantity,
            status: 'OPEN'
        });

        const oppositeSide = side === 'BUY' ? 'SELL' : 'BUY';
        const priceCondition = side === 'BUY' ? { $lte: price } : { $gte: price };
        const sortOrder = side === 'BUY' 
            ? { price: 1, createdAt: 1 }   
            : { price: -1, createdAt: 1 }; 

        const matchedOrders = await Order.find({
            eventId, outcome, side: oppositeSide,
            status: { $in: ['OPEN', 'PARTIAL'] },
            price: priceCondition
        }).sort(sortOrder); 

        for (let match of matchedOrders) {
            if (remainingQuantity === 0) break; 
            if (match.userId.toString() === userId.toString()) continue;

            const tradeQty = Math.min(remainingQuantity, match.remainingQuantity);
            const executionPrice = match.price; 

            const totalTradeValue = tradeQty * executionPrice;
            totalVolumeMatched += totalTradeValue;

            remainingQuantity -= tradeQty;
            match.remainingQuantity -= tradeQty;

            match.status = match.remainingQuantity === 0 ? 'FILLED' : 'PARTIAL';
            await match.save(); 

            // 🏦 STEP 7: THE NEW CASHIER (Much Simpler!)
            // Because EVERYONE pays upfront now, we just hand out the rewards!
            if (side === 'BUY') {
                // Buyer gets shares (They already paid cash)
                await User.findByIdAndUpdate(userId, { $inc: { [assetKey]: tradeQty } });
                // Seller gets cash (They already paid shares)
                await User.findByIdAndUpdate(match.userId, { $inc: { "balance.USD": totalTradeValue } });
            } else {
                // Seller gets cash (They already paid shares)
                await User.findByIdAndUpdate(userId, { $inc: { "balance.USD": totalTradeValue } });
                // Buyer gets shares (They already paid cash)
                await User.findByIdAndUpdate(match.userId, { $inc: { [assetKey]: tradeQty } });
            }
        } 

        newOrder.remainingQuantity = remainingQuantity;
        if (remainingQuantity === 0) {
            newOrder.status = 'FILLED';
        } else if (remainingQuantity < quantity) {
            newOrder.status = 'PARTIAL';
        } 

        await newOrder.save(); 

        if (totalVolumeMatched > 0) {
            await Event.findByIdAndUpdate(eventId, {
                $inc: { totalVolume: totalVolumeMatched }
            }); 
        }

        return newOrder; 

    } catch (error) {
        throw new Error(`Matching Engine Error: ${error.message}`);
    }
}