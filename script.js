let planoSelecionado = "";
let valorSelecionado = 0;


// Selecionar plano
function selecionarPlano(elemento, nome, valor) {

  document.querySelectorAll(".plano").forEach(p => {
    p.classList.remove("selecionado");
  });

  elemento.classList.add("selecionado");

  planoSelecionado = nome;
  valorSelecionado = valor;

  document.getElementById("planoEscolhido").innerText =
    "Plano: " + nome + " | Valor: R$ " + valor + ",00";

  document.getElementById("valorPix").innerText =
    "Valor para pagamento: R$ " + valor + ",00";

  atualizarWhats();
}


// Copiar PIX
function copiarPix() {

  const campo = document.getElementById("pixKey");

  campo.select();
  campo.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(campo.value);

  alert("Chave PIX copiada!");
}


// Gerar vencimento
function gerarVencimento() {

  const data = document.getElementById("dataInicio").value;

  if (!data) {
    alert("Selecione a data do pagamento.");
    return;
  }

  const inicio = new Date(data);
  const vencimento = new Date(inicio);

  vencimento.setMonth(vencimento.getMonth() + 1);

  const dia = String(vencimento.getDate()).padStart(2, "0");
  const mes = String(vencimento.getMonth() + 1).padStart(2, "0");
  const ano = vencimento.getFullYear();

  document.getElementById("saida").innerText =
    "Vencimento: " + dia + "/" + mes + "/" + ano;

  atualizarWhats();
}


// Atualiza WhatsApp
function atualizarWhats() {

  let msg = "Olá! Fiz o pagamento do plano.";

  if (planoSelecionado) {
    msg += "%0APlano: " + planoSelecionado;
  }

  if (valorSelecionado > 0) {
    msg += "%0AValor: R$ " + valorSelecionado + ",00";
  }

  const venc = document.getElementById("saida").innerText;

  if (venc) {
    msg += "%0A" + venc;
  }

  msg += "%0A%0AEstou enviando o comprovante.";

  const link =
    "https://wa.me/5532998697240?text=" + msg;

  document.getElementById("botaoWhats").href = link;
}

