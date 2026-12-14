const hasOwn = (value, key) =>
    Object.prototype.hasOwnProperty.call(value, key)

const validateCartUpdate = (userData, itemId, size, quantity) => {
    if (
        typeof itemId !== "string" || itemId.trim() === "" ||
        typeof size !== "string" || size.trim() === "" ||
        !Number.isInteger(quantity) || quantity < 1
    ) {
        return {
            status: 400,
            message: "Invalid cart update details"
        }
    }

    if (!userData) {
        return {
            status: 404,
            message: "User not found"
        }
    }

    const cartData = userData.cartData

    if (
        !cartData ||
        !hasOwn(cartData, itemId) ||
        !cartData[itemId] ||
        typeof cartData[itemId] !== "object" ||
        !hasOwn(cartData[itemId], size)
    ) {
        return {
            status: 404,
            message: "Product or size not found in cart"
        }
    }

    return null
}

export { validateCartUpdate }