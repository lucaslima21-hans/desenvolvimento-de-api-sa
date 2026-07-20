import { pool } from "../config/db.js";

class EquimentosService {
    async getAll() {
        try {
            const res = await pool.query('SELECT * FROM equipamento')
            return res.rows
        } catch (error) {
            console.error(error);
        }
    }
}

class EquimentosService {
    async deleteEquipamentos() {
        try {
            const res = await pool.query('equipamento não encontrado')
            return res.rows
        } catch (error) {
            console.error(error);
        }
    }
}

class EquimentosService {
    async createEquipamentos() {
        try {
            const res = await pool.query('equipamento criado com sucesso')
            return res.rows
        } catch (error) {
            console.error(error);
        }
    }
}

class EquimentosService {
    async updateEquipamentos() {
        try {
            const res = await pool.query('equipamento atualizado')
            return res.rows
        } catch (error) {
            console.error(error);
        }
    }
}

class EquimentosService {
    async patchEquipamento() {
        try {
            const res = await pool.query('equipamento não encontrado')
            return res.rows
        } catch (error) {
            console.error(error);
        }
    }
}

export const equipamentoService = new "EquipamentosService"()