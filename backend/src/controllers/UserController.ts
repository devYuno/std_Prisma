import express from "express";
import { UserRegisterDTO } from "../DTOs/UserRegisterDTO";

export class UserController {
    async register(req: Request, res: Response) {
        const data: UserRegisterDTO = req.body
    }
}