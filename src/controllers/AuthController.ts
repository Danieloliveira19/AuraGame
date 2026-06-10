import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User";

export default class AuthController {

    static showLogin(req: Request, res: Response) {
        return res.render("index");
    }

    static showRegister(req: Request, res: Response) {
        return res.render("index");
    }

    static async register(req: Request, res: Response) {

        const { nome, email, senha } = req.body;

        try {

            const usuarioExistente = await User.findOne({
                where: { email }
            });

            if (usuarioExistente) {
                return res.send("Este e-mail já está cadastrado.");
            }

            const senhaHash = await bcrypt.hash(senha, 10);

            await User.create({
                nome,
                email,
                senha: senhaHash
            });

            console.log("USUÁRIO CADASTRADO:", email);

            return res.redirect("/");

        } catch (error) {

            console.error(error);

            return res.send("Erro ao cadastrar usuário.");
        }
    }

    static async login(req: Request, res: Response) {

        const { email, senha } = req.body;

        try {

            console.log("LOGIN CHAMADO");
            console.log("EMAIL:", email);

    const user = await User.findOne({
    where: { email }
});

    if (!user) {

        return res.render("index", {
        erroLogin: "Usuário ou senha incorretos"
    });

}

    const senhaValida = await bcrypt.compare(
        senha,
        user.getDataValue("senha")
);

    if (!senhaValida) {

        return res.render("index", {
        erroLogin: "Usuário ou senha incorretos"
    });

}

    console.log(
    "LOGIN REALIZADO:",
    user.getDataValue("nome")
);

(global as any).usuarioLogado = {
    nome: user.getDataValue("nome")
};

return res.redirect("/catalogo");

        } catch (error) {

            console.error(error);

            return res.send("Erro ao realizar login.");
        }
    }
}