const nome = document.querySelector("#nome")
const rm = document.querySelector("#rm")
const idade = document.querySelector("#idade")
const enviar = document.querySelector("#enviar")
const form = document.querySelector("form")
const tabela = document.querySelector("tbody")

form.addEventListener("submit", (ev)=> {
    ev.preventDefault();
    const tr = document.createElement("tr");
    tr.innerHTML=`
    <td>${nome.value}</td>
    <td>${rm.value}</td>
    <td>${idade.value}</td>
    `
    tabela.appendChild(tr);
    form.reset();
} )


