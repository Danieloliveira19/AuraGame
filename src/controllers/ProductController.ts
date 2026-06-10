import { Request, Response } from "express";
import Product from "../models/Product";

export default class ProductController {

    static async list(req: Request, res: Response) {

        const products = await Product.findAll();

        res.render("products/list", {
            products
        });
    }

    static showCreate(req: Request, res: Response) {
        res.render("products/create");
    }

    static async create(req: Request, res: Response) {

        const {
            nome,
            preco,
            tempoUso,
            vendedor,
            categoria,
            descricao,
            imagem
        } = req.body;

        try {

            await Product.create({
                nome,
                preco,
                tempoUso,
                vendedor,
                categoria,
                descricao,
                imagem
            });

            res.redirect("/catalogo?sucesso=produto");

        } catch (error) {

            console.error(error);

            res.send("Erro ao cadastrar produto.");
        }
    }

    static async showEdit(req: Request, res: Response) {

        const id = Number(req.params.id);

        const product = await Product.findByPk(id);

        if (!product) {
            return res.send("Produto não encontrado.");
        }

        res.render("products/edit", {
            product
        });
    }

    static async update(req: Request, res: Response) {

        const id = Number(req.params.id);

        const {
            nome,
            preco,
            tempoUso,
            vendedor,
            categoria,
            descricao,
            imagem
        } = req.body;

        try {

            await Product.update(
                {
                    nome,
                    preco,
                    tempoUso,
                    vendedor,
                    categoria,
                    descricao,
                    imagem
                },
                {
                    where: { id }
                }
            );

            res.redirect("/catalogo?sucesso=editado");

        } catch (error) {

            console.error(error);

            res.send("Erro ao atualizar produto.");
        }
    }

    static async delete(req: Request, res: Response) {

        const id = Number(req.params.id);

        try {

            await Product.destroy({
                where: { id }
            });

            res.redirect("/catalogo?sucesso=excluido");

        } catch (error) {

            console.error(error);

            res.send("Erro ao excluir produto.");
        }
    }
}