import test from "node:test";
import assert from "node:assert/strict";

import {
    validateRegisterInput,
    validateLoginInput
} from "../utils/authValidation.js";

test("accepts valid registration input", () => {
    const result = validateRegisterInput({
        name: "Dada",
        email: "dada@example.com",
        password: "password123"
    });

    assert.equal(result.valid, true);
});

test("normalizes registration email", () => {
    const result = validateRegisterInput({
        name: "Dada",
        email: " DADA@EXAMPLE.COM ",
        password: "password123"
    });

    assert.equal(result.data.email, "dada@example.com");
});

test("rejects missing registration body", () => {
    assert.equal(validateRegisterInput(null).valid, false);
});

test("rejects empty or oversized names", () => {
    assert.equal(validateRegisterInput({
        name: " ",
        email: "dada@example.com",
        password: "password123"
    }).valid, false);

    assert.equal(validateRegisterInput({
        name: "a".repeat(101),
        email: "dada@example.com",
        password: "password123"
    }).valid, false);
});

test("rejects invalid registration email", () => {
    assert.equal(validateRegisterInput({
        name: "Dada",
        email: "invalid-email",
        password: "password123"
    }).valid, false);
});

test("rejects short registration password", () => {
    assert.equal(validateRegisterInput({
        name: "Dada",
        email: "dada@example.com",
        password: "123"
    }).valid, false);
});

test("accepts valid login input", () => {
    assert.equal(validateLoginInput({
        email: "dada@example.com",
        password: "password123"
    }).valid, true);
});

test("rejects missing login credentials", () => {
    assert.equal(validateLoginInput({}).valid, false);
    assert.equal(validateLoginInput(null).valid, false);
});
