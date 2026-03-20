import express from "express";

const router = express.Router();

router.get("/", (_req, res) => {
    res.render("paginas/pagina-inicial");
});

router.get("/NTM/sobre", async (_req, res) => {
    res.render("paginas/NTM/sobre-ntm");
});

router.get("/NTM/equipe", async (_req, res) => {
    res.render("paginas/NTM/nossa-equipe");
});

router.get("/NTM/na-escola", async (_req, res) => {
    res.render("paginas/NTM/ntm-na-escola");
});

router.get("/NTM/formacao-continuada", async (_req, res) => {
    res.render("paginas/NTM/formacao-continuada");
});

export default router;
