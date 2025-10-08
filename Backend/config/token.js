import jwt from 'jsonwebtoken'; 

export const genToken = async (userId) => {
    try {
        let token = await jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '10d' });
        return token;
    } catch (error) {
        console.error('Token generation failed:', error);
        throw new Error("Token creation failed"); 
    } 
};


