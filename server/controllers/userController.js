import User from "../models/user.js"
export const getPortfolio = async(req,res) =>{

    try{

    const userId = req.user._id;

    const user = await User.findById(userId)

    const name = user.name;
    const email = user.email;

    if(!user)
        return res.status(404).json({message:"user no found"})


    const balanceData  = Object.fromEntries(user.balance);

    
    
    const useBalance = balanceData['USD'] || 0

    const portfolio = {
        
    };


    for (const [key, value] of Object.entries(balanceData)) {
            if (key !== 'USD' && value > 0) {
                portfolio[key] = value;
            }
        }

    res.status(200).json({
        success: true,
        data:{
            usdBalance:useBalance,
            portfolio:portfolio,
            rawBalance:balanceData,
            name:name,
            email:email
        }
    })
   

    } catch (error) {
        console.error("Fetch Balance Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }

}