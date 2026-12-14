import test from "node:test"
import assert from "node:assert/strict"
import { validateCartUpdate } from "../utils/cartValidation.js"

const existingUser = {
    cartData: {
        product123: {
            M: 1,
            L: 2
        }
    }
}

test("accepts a positive integer quantity for an existing cart item and size", () => {
    assert.equal(
        validateCartUpdate(existingUser, "product123", "M", 2),
        null
    )
})

test("rejects zero quantity", () => {
    assert.equal(
        validateCartUpdate(existingUser, "product123", "M", 0).status,
        400
    )
})

test("rejects negative quantity", () => {
    assert.equal(
        validateCartUpdate(existingUser, "product123", "M", -1).status,
        400
    )
})

test("rejects fractional quantity", () => {
    assert.equal(
        validateCartUpdate(existingUser, "product123", "M", 1.5).status,
        400
    )
})

test("rejects missing item or size fields", () => {
    assert.equal(
        validateCartUpdate(existingUser, "", "M", 1).status,
        400
    )
    assert.equal(
        validateCartUpdate(existingUser, "product123", "", 1).status,
        400
    )
})

test("returns not found when the user does not exist", () => {
    assert.deepEqual(
        validateCartUpdate(null, "product123", "M", 1),
        { status: 404, message: "User not found" }
    )
})

test("returns not found when the product is not in the cart", () => {
    assert.equal(
        validateCartUpdate(existingUser, "missing-product", "M", 1).status,
        404
    )
})

test("returns not found when the size is not in the cart", () => {
    assert.equal(
        validateCartUpdate(existingUser, "product123", "XL", 1).status,
        404
    )
})

test("does not accept inherited product keys", () => {
    const cartData = Object.create({ inheritedProduct: { M: 1 } })
    assert.equal(
        validateCartUpdate({ cartData }, "inheritedProduct", "M", 1).status,
        404
    )
})