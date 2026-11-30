export const validateStringBody = (req, res, next) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: [{ field: "body", message: "Request body must be a valid JSON object" }],
        });
    }

    const errors = [];
    const { title, description } = req.body;

    if (title === undefined || title === null) {
        errors.push({
            field: "title",
            message: "Task title is required",
        });
    } else if (typeof title !== "string") {
        errors.push({
            field: "title",
            message: "Task title must be a string",
        });
    } else if (title.trim().length === 0) {
        errors.push({
            field: "title",
            message: "Task title is required",
        });
    }

    if (description !== undefined && typeof description !== "string") {
        errors.push({
            field: "description",
            message: "Task description must be a string",
        });
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors,
        });
    }

    next();
};