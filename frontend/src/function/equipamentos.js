export async function cadastrarEquipamentos(e) {
    
    e.preventDefault();

    
    const form = e.target;
    const formData = new FormData(form);
    const nome = formData.get("nome");
    console.log("nome do equipamentos", nome);


    try {
        const res = await fetch("http://localhost:3000/equipamentos", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nome })
        })
        console.log(res);

    } catch (error) {
        console.error(error);
    }
}