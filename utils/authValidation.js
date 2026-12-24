import validator from "validator";

const isObject = (value) =>
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);

const normalizeEmail = (email) =>
    typeof email === "string" ? email.trim().toLowerCase() : "";

export const validateRegisterInput = (input) => {
    if (!isObject(input)) {
        return { valid: false, message: "Invalid request body." };
    }

    const name =
        typeof input.name === "string" ? input.name.trim() : "";

    const email = normalizeEmail(input.email);
    const password = input.password;

    if (!name || name.length > 100) {
        return {
            valid: false,
            message: "Name must contain 1 to 100 characters."
        };
    }

    if (!validator.isEmail(email)) {
        return {
            valid: false,
            message: "Please enter a valid email."
        };
    }

    if (typeof password !== "string" || password.length < 8) {
        return {
            valid: false,
            message: "Password must contain at least 8 characters."
        };
    }

    return {
        valid: true,
        data: { name, email, password }
    };
};

export const validateLoginInput = (input) => {
    if (!isObject(input)) {
        return { valid: false, message: "Invalid request body." };
    }

    const email = normalizeEmail(input.email);
    const password = input.password;

    if (!validator.isEmail(email)) {
        return {
            valid: false,
            message: "Please enter a valid email."
        };
    }

    if (typeof password !== "string" || !password.length) {
        return {
            valid: false,
            message: "Password is required."
        };
    }

    return {
        valid: true,
        data: { email, password }
    };
};
