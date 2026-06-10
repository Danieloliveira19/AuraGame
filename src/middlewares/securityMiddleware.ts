import { Request, Response, NextFunction } from "express";

export const securityMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    const blockedPatterns = [
        "--",
        ";",
        "DROP",
        "DELETE",
        "TRUNCATE"
    ];

    const bodyString = JSON.stringify(req.body).toUpperCase();

    for (const pattern of blockedPatterns) {
        if (bodyString.includes(pattern)) {
            return res.status(400).send("Entrada inválida.");
        }
    }

    next();
};