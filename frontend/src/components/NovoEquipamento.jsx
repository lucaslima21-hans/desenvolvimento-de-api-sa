import { cadastrarEquipamentos } from "../function/equipamentos.js";
import { cadastrarEquipamentos } from "../functions/equipamentos.js";

export default function FormEquipamento() {
    return (
        <form onSubmit={cadastrarEquipamento}>
            <label htmlFor="">
                Equipamento Nome:
                <input type="text" name="nome" />
            </label>
            <button type="submit">Cadastrar Equipamento</button>
        </form>
    )
}