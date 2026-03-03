function calcular() {
    let preco = parseFloat(document.getElementById("preco").value);
    let quantidade = parseInt(document.getElementById("qtd").value);
    let cupom = document.getElementById("cupom").value === "true";

    if (isNaN(preco) || isNaN(quantidade)) {
        document.getElementById("resultado").innerText = "Erro: valor inválido.";
        return;
    }

    let subtotal = preco * quantidade;

    if (cupom) {
        subtotal *= 0.9;
    }

    let totalFormatado = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    document.getElementById("resultado").innerText = totalFormatado;

    console.log("Funcionou!");
}