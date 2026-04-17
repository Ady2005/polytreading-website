import Event from '../models/event.js';
import Order from '../models/order.js';

export const getEvents = async (req, res) => {
    try {
        // STEP 1: Fetch only OPEN events
        const events = await Event.find({ status: 'OPEN' });

        // STEP 2: Map through events to attach prices
        const eventsWithPrices = await Promise.all(events.map(async (event) => {

            // STEP 3 & 4: Find highest BUY orders for YES and NO
            const [bestYesOrder, bestNoOrder] = await Promise.all([
                Order.findOne({
                    eventId: event._id,
                    outcome: 'YES',
                    side: 'BUY',
                    status: { $in: ['OPEN', 'PARTIAL'] }
                }).sort({ price: -1 }), // Sort Price DESC (Highest)

                Order.findOne({
                    eventId: event._id,
                    outcome: 'NO',
                    side: 'BUY',
                    status: { $in: ['OPEN', 'PARTIAL'] }
                }).sort({ price: -1 })
            ]);

            // STEP 5: Set Initial Prices
            let yesPrice = bestYesOrder ? bestYesOrder.price : null;
            let noPrice = bestNoOrder ? bestNoOrder.price : null;

            // STEP 6: Apply the "Complementary" Rule (YES + NO = 10)
            if (yesPrice !== null && noPrice === null) {
                noPrice = 10 - yesPrice;
            } else if (yesPrice === null && noPrice !== null) {
                yesPrice = 10 - noPrice;
            } else if (yesPrice === null && noPrice === null) {
                yesPrice = 5;
                noPrice = 5;
            }

            // STEP 7: Build the object
            return {
                _id: event._id,
                title: event.title,
                description: event.description,
                category: event.category,
                yesPrice: yesPrice,
                noPrice: noPrice,
                totalVolume: event.totalVolume || 0,
                status: event.status,
               
            };
        }));

        // STEP 8: Send it to the frontend
        res.status(200).json({
            success: true,
            data: eventsWithPrices
        });

    } catch (error) {
        console.error("Fetch Events Error:", error);
        res.status(500).json({ success: false, message: "Error fetching market data" });
    }
};


export const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ success: false, message: "Event not found" });
        }

        // Calculate prices like in getEvents
        const [bestYesOrder, bestNoOrder] = await Promise.all([
            Order.findOne({
                eventId: event._id,
                outcome: 'YES',
                side: 'BUY',
                status: { $in: ['OPEN', 'PARTIAL'] }
            }).sort({ price: -1 }),

            Order.findOne({
                eventId: event._id,
                outcome: 'NO',
                side: 'BUY',
                status: { $in: ['OPEN', 'PARTIAL'] }
            }).sort({ price: -1 })
        ]);

        let yesPrice = bestYesOrder ? bestYesOrder.price : null;
        let noPrice = bestNoOrder ? bestNoOrder.price : null;

        if (yesPrice !== null && noPrice === null) {
            noPrice = 10 - yesPrice;
        } else if (yesPrice === null && noPrice !== null) {
            yesPrice = 10 - noPrice;
        } else if (yesPrice === null && noPrice === null) {
            yesPrice = 5;
            noPrice = 5;
        }

        const eventWithPrices = {
            _id: event._id,
            title: event.title,
            description: event.description,
            category: event.category,
            status: event.status,
            yesPrice: yesPrice,
            noPrice: noPrice,
            totalYesVolume: event.totalYesVolume || 0,
            totalVolume: event.totalVolume || 0
        };

        res.status(200).json({ success: true, data: eventWithPrices });
    } catch (error) {
        console.error("Fetch Event Error:", error);
        res.status(500).json({ success: false, message: "Error fetching event data" });
    }
};