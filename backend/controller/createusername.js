import users from '../models/user_model.js'; // Don't forget this import!

export const createusername = async (req, res) => {
    try {
        const userdata = req.body;
        console.log('Received data:', userdata);
        
        // STEP 1: Validate BEFORE saving
        if (!userdata.username) {
            return res.status(400).json({
                success: false,
                message: "Username is required"
            });
        }
        
        if (!userdata.email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }
        
        // STEP 2: Check if user already exists
        const existingUser = await users.findOne({
            $or: [
                { username: userdata.username },
                { email: userdata.email }
            ]
        });
        
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }
        
        // STEP 3: Create and save user
        const newUser = new users(userdata);
        const savedUser = await newUser.save();
        
        console.log('User saved successfully:', savedUser);
        
        // STEP 4: Send success response with saved data
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
               
                username: savedUser.username,
                email: savedUser.email,
                
            }
        });
        
    } catch (error) {
        console.error("Error creating user:", error);
        
        // Handle MongoDB validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errors
            });
        }
        
        // Handle duplicate key errors
        if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0];
            return res.status(409).json({
                success: false,
                message: `${field} already exists`
            });
        }
        
        // Handle other errors
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};