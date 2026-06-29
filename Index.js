const etapasPadrao = {

contato:[
`Olá! Tudo bem? 😊

Me chamo Hian, sou consultor educacional da UniVitória TEC.

Vi que você demonstrou interesse em uma certificação técnica.

Você já trabalha na área que deseja se certificar?`
],

experiencia:[
`Ótimo! 👍

E há quanto tempo você atua nessa área?`,

`Excelente! 👏

Então você já possui uma experiência muito relevante no setor.

Você possui ensino médio completo?`
],

apresentacao:[
`Perfeito 👍

O Técnico por Competência é uma modalidade voltada justamente para profissionais que já possuem experiência prática na área.

Você realiza uma avaliação online e, após aprovação, conquista seu diploma técnico.

✅ Diploma reconhecido pelo MEC
✅ Registro no SISTEC
✅ Processo online
✅ Válido em todo território nacional

O que você achou da modalidade?`
],

interesse:[
`Parece fazer sentido para sua realidade profissional então 😊`
],

oferta:[
`Com base no seu perfil, você possui um ótimo enquadramento para a certificação.

🎓 Técnico por Competência

💥 Apenas R$899,00 à vista

ou

💳 12x de R$119,00

O que você achou da condição?`
],

objecoes:[
`Vou pensar.`,

`Vou pesquisar outras propostas.`,

`Está caro.`,

`Não conheço a instituição.`
],

fechamento:[
`Perfeito 😊

Posso te explicar agora os próximos passos para realizarmos sua matrícula?`,

`Posso reservar essa condição para você e iniciar seu processo de matrícula?`,

`Se estiver de acordo, já posso te enviar a ficha de matrícula para dar continuidade.`
],

recuperacao:[
`Olá, [Nome] 😊

Conseguiu analisar a proposta que conversamos?`,

`Oi, [Nome].

Você ainda pretende conquistar sua certificação técnica este ano?`,

`Olá 😊

Vou encerrar seu atendimento por falta de retorno.

Caso ainda tenha interesse, basta me responder com TENHO INTERESSE.`
]

};

let etapas =
JSON.parse(localStorage.getItem("fluxoTecnico"))
|| etapasPadrao;

let etapaAtual = null;

function salvar(){

localStorage.setItem(
"fluxoTecnico",
JSON.stringify(etapas)
);

}

function abrirEtapa(nome){

etapaAtual = nome;

document.getElementById("tituloEtapa")
.innerText = nome.toUpperCase();

const container =
document.getElementById("mensagens");

container.innerHTML = "";

etapas[nome].forEach((msg,index)=>{

container.innerHTML += `
<div class="card">

<textarea>${msg}</textarea>

<div class="acoes">

<button
class="copiar"
onclick="copiarMensagem(${index})">
Copiar
</button>

<button
class="excluir"
onclick="excluirMensagem(${index})">
Excluir
</button>

</div>

</div>
`;

});

}

function copiarMensagem(index){

navigator.clipboard.writeText(
etapas[etapaAtual][index]
);

alert("Mensagem copiada!");
}

function excluirMensagem(index){

etapas[etapaAtual].splice(index,1);

salvar();

abrirEtapa(etapaAtual);

}

function adicionarMensagem(){

if(!etapaAtual){

alert("Selecione uma etapa.");

return;

}

const texto =
document.getElementById("novaMensagem")
.value;

if(!texto.trim()) return;

etapas[etapaAtual].push(texto);

salvar();

document.getElementById(
"novaMensagem"
).value = "";

abrirEtapa(etapaAtual);

}