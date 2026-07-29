let lancamentos = JSON.parse(localStorage.getItem("lancamentos")) || [];

const lista = document.getElementById("listaLancamentos");
const totalEntradas = document.getElementById("totalEntradas");
const totalSaidas = document.getElementById("totalSaidas");
const saldoTotal = document.getElementById("saldoTotal");

document.getElementById("btnAdicionar").addEventListener("click", adicionar);

document.getElementById("pesquisa").addEventListener("input", renderizar);
document.getElementById("filtroTipo").addEventListener("change", renderizar);
document.getElementById("filtroCategoria").addEventListener("change", renderizar);

function adicionar(){

    const tipo = document.getElementById("tipo").value;
    const categoria = document.getElementById("categoria").value;
    const descricao = document.getElementById("descricao").value.trim();
    const valor = parseFloat(document.getElementById("valor").value);
    const data = document.getElementById("data").value;

    if(descricao==="" || isNaN(valor)){
        alert("Preencha todos os campos.");
        return;
    }

    lancamentos.push({
        id:Date.now(),
        tipo,
        categoria,
        descricao,
        valor,
        data
    });

    salvar();

    document.getElementById("descricao").value="";
    document.getElementById("valor").value="";
    document.getElementById("data").value="";

    renderizar();

}

function salvar(){
    localStorage.setItem("lancamentos",JSON.stringify(lancamentos));
}

function excluir(id){

    if(!confirm("Excluir lançamento?")) return;

    lancamentos=lancamentos.filter(l=>l.id!==id);

    salvar();

    renderizar();

}

function renderizar(){

    lista.innerHTML="";

    const pesquisa=document.getElementById("pesquisa").value.toLowerCase();

    const filtroTipo=document.getElementById("filtroTipo").value;

    const filtroCategoria=document.getElementById("filtroCategoria").value;

    let entradas=0;
    let saidas=0;

    lancamentos.forEach(l=>{

        if(l.tipo==="entrada")
            entradas+=l.valor;
        else
            saidas+=l.valor;

    });

    totalEntradas.innerHTML=
    entradas.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

    totalSaidas.innerHTML=
    saidas.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

    saldoTotal.innerHTML=
    (entradas-saidas).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

    const filtrados=lancamentos.filter(l=>{

        if(filtroTipo && l.tipo!==filtroTipo)
            return false;

        if(filtroCategoria && l.categoria!==filtroCategoria)
            return false;

        if(!l.descricao.toLowerCase().includes(pesquisa))
            return false;

        return true;

    });

    if(filtrados.length===0){

        lista.innerHTML="<p class='vazio'>Nenhum lançamento encontrado.</p>";
        return;

    }

    filtrados.sort((a,b)=>b.id-a.id);

    filtrados.forEach(l=>{

        const div=document.createElement("div");

        div.className="lancamento "+l.tipo;

        div.innerHTML=`

        <div class="info">

            <h3>${l.descricao}</h3>

            <p>${l.categoria}</p>

            <p>${l.data || ""}</p>

        </div>

        <div>

            <div class="valor ${l.tipo}">
            ${l.tipo==="entrada"?"+":"-"}
            ${l.valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
            </div>

            <div class="botoes">

                <button class="btnExcluir" onclick="excluir(${l.id})">
                Excluir
                </button>

            </div>

        </div>

        `;

        lista.appendChild(div);

    });

}

renderizar();