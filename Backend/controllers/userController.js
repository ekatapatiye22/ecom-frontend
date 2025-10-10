import User from '../model/usermodel.js';

export const getCurrentUser = async (req, res) => { 
    try{
              let user = await User.findById(req.userId).select("-password");
        if(!user){
            return res.status(404 ).json({message: "User not found"});
        }
        return res.status(200).json(user);
    }
    catch(error){
        console.error("error:", error);       
        return res.status(500).json({ message: `getCurrentUser: ${error.message}` });  

    }
}

export const clearCart = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.userId, { cartData: {} });
        res.status(200).json({ message: "Cart cleared successfully." });
    } catch (error) {
        console.error("error:", error);
        res.status(500).json({ message: `clearCart: ${error.message}` });
    }
}