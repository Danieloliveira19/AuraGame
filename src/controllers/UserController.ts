import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User";

export default class UserController {

    static async list(req: Request, res: Response) {

        const users = await User.findAll();

        res.render("users/list", {
            users
        });
    }

    static showCreate(req: Request, res: Response) {
        res.render("users/create");
    }

    static async create(req: Request, res: Response) {

        const { nome, email, senha } = req.body;

        try {

            const senhaHash = await bcrypt.hash(senha, 10);

            await User.create({
                nome,
                email,
                senha: senhaHash
            });

            res.redirect("/users");

        } catch (error) {

            console.error(error);

            res.send("Erro ao cadastrar usuário.");
        }
    }

    static async showEdit(req: Request, res: Response) {

        const id = Number(req.params.id);

        const user = await User.findByPk(id);

        if (!user) {
            return res.send("Usuário não encontrado.");
        }

        res.render("users/edit", {
            user
        });
    }

    static async update(req: Request, res: Response) {

        const id = Number(req.params.id);

        const { nome, email, senha } = req.body;

        try {

            const user = await User.findByPk(id);

            if (!user) {
                return res.send("Usuário não encontrado.");
            }

            const dadosAtualizados: any = {
                nome,
                email
            };

            if (senha && senha.trim() !== "") {

                dadosAtualizados.senha = await bcrypt.hash(
                    senha,
                    10
                );
            }

            await User.update(
                dadosAtualizados,
                {
                    where: { id }
                }
            );

            res.redirect("/users");

        } catch (error) {

            console.error(error);

            res.send("Erro ao atualizar usuário.");
        }
    }

    static async delete(req: Request, res: Response) {

        const id = Number(req.params.id);

        try {

            await User.destroy({
                where: { id }
            });

            res.redirect("/users");

        } catch (error) {

            console.error(error);

            res.send("Erro ao excluir usuário.");
        }
    }
}