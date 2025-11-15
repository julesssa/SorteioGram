document.getElementById("btnSortear").addEventListener("click", async () => {
    
    const nomes = document.getElementById("nomes").value
        .split("\n")
        .map(n => n.trim())
        .filter(n => n.length > 0);

    if (nomes.length === 0) {
        alert("Digite pelo menos um nome!");
        return;
    }

    try {
        
        const response = await fetch("http://localhost:3000/sorteio");
        const data = await response.json();
        
        
        const numero = data.resultado;

        
        const indice = numero % nomes.length;

        const vencedor = nomes[indice];

        document.getElementById("resultado").innerText =
            "🎉 Vencedor: " + vencedor;

    } catch (err) {
        console.error(err);
        alert("Erro ao conectar ao servidor!");
    }
});
