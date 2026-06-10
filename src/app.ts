import express from "express";
import path from "path";
import sequelize from "./config/database";
import Product from "./models/Product";
import "./models/User";
import "./models/Product";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import userRoutes from "./routes/userRoutes";

const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Arquivos estáticos
app.use(express.static(path.join(__dirname, "../public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

// Rotas
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/users", userRoutes);

// Página inicial (Login)
app.get("/", (req, res) => {

    res.render("index", {
        erroLogin: null
    });

});

// Página catálogo
app.get("/catalogo", async (req, res) => {

    const products =
        await Product.findAll();

    res.render("catalogo", {
    usuario:
        (global as any).usuarioLogado || {
            nome: "Visitante"
        },
    products,
    sucesso: req.query.sucesso
});

});

// Banco
sequelize.sync()
    .then(() => {
        console.log("Banco sincronizado");
    })
    .catch((error) => {
        console.error(error);
    });

// Servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});