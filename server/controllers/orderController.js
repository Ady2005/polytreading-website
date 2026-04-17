import User from "../models/user.js";
import Order from "../models/order.js";
import Event from "../models/event.js";
import {matchOrder} from "../services/matchingEngine.js";

export const my_orders = async(req,res)=>{

    try {
        const userId = req.user._id;

        const orders = await Order.find({userId:userId}).sort({createdAt:-1})

        const formattedOrders = orders.map(order => ({
            eventId: order.eventId,
            outcome: order.outcome,
            side: order.side,
            price: order.price,
            remainingQuantity: order.remainingQuantity,
            status: order.status
        }))

      

        res.status(200).json(formattedOrders)

    } catch (error) {
        console.error("Fetch Orders Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }

} 

export const place_Order = async(req,res)=>{
    try {
        const userId = req.user._id;
        const { eventId, outcome, side, price, quantity } = req.body;
       

        if(!eventId || !outcome || !side || !price || !quantity){
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const orderResult = await matchOrder({ userId, eventId, outcome, side, price, quantity });

        res.status(200).json({ success: true, message: "Order placed successfully", order: orderResult });

    } catch (error) {
        console.error("Place Order Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }

}