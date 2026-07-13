export default function EquipamentoComponent({ data }) {
    console.log("Chegue aqui", data);

    return (
        <div>
            <h1>{data.nome}</h1>
        </div>
    )
}

