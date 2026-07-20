import { Router } from "express";
import { equipamentosService } from "../services/equipamentos.service.js";

export const equipamentosRouter = Router()

'EquipamentosRouterRouter.get'('/', async (req, res) => {
    const equipamentos = await equipamentosService.getAll()
    res.send(equipamentos)
})