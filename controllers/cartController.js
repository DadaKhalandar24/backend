import userModel from "../models/userModel.js"
import { validateCartUpdate } from "../utils/cartValidation.js"


// add products to user cart
const addToCart = async (req,res) => {
    try {
        
        const { userId, itemId, size } = req.body

        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1
            }
            else {
                cartData[itemId][size] = 1
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        await userModel.findByIdAndUpdate(userId, {cartData})

        res.json({ success: true, message: "Added To Cart" })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// update user cart
const updateCart = async (req,res) => {
    try {
        const { userId, itemId, size, quantity } = req.body

        const userData = await userModel.findById(userId)
        const validationError = validateCartUpdate(userData, itemId, size, quantity)

        if (validationError) {
            return res.status(validationError.status).json({
                success: false,
                message: validationError.message
            })
        }

        const cartData = userData.cartData || {}
        cartData[itemId][size] = quantity

        await userModel.findByIdAndUpdate(userId, { cartData })

        return res.json({ success: true, message: "Cart Updated" })
    } catch (error) {
        console.error("Cart update error:", error)
        return res.status(500).json({
            success: false,
            message: "Unable to update cart"
        })
    }
}


// get user cart data
const getUserCart = async (req,res) => {

    try {
        
        const { userId } = req.body
        
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        res.json({ success: true, cartData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

export { addToCart, updateCart, getUserCart }