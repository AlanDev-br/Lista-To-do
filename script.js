

let listElement = document.querySelector("#app ul") // querySelector é mais usado hoje do que o getElementById, pq é mais versátil e pode ser usado em id,class,tag,div,p
let inputElement = document.querySelector("#app input")
let buttonElement = document.querySelector("#app button")

let tarefas = JSON.parse(localStorage.getItem('@listaTarefas')) || [] // array começa vazio

function renderTarefas(){
    listElement.innerHTML = "" // Limpa o conteúdo HTML da ul
    
    tarefas.map((todo)=>{
    
        let liElement = document.createElement('li') //cria Novo elemento li na memoria
        let tarefaText = document.createTextNode(todo) // Cria um nó de texto

        let linkElement = document.createElement('a')
        linkElement.setAttribute("href","#") 

        let linkText = document.createTextNode("Excluir")
        linkElement.appendChild(linkText)

        let posicao = tarefas.indexOf(todo)

        linkElement.setAttribute("onclick", `deletarTarefa(${posicao})`)
        
        liElement.appendChild(tarefaText)
        liElement.appendChild(linkElement)
        listElement.appendChild(liElement) // Adiciona esse li dentro da ul
    })
}

renderTarefas()

function adicionarTarefas(){
    if(inputElement.value === ""){ // Se o Input estiver vazio
        alert('Digite Alguma Tarefa') // Aparece Alerta avisando para digitar tarefa
        return false // interrompe a execuçao da função, para nao continuar para o else
    }else{
        let novaTarefa = inputElement.value // Cria uma variável
        tarefas.push(novaTarefa) //  metodo para adicionar algo em um array
        inputElement.value = '' // Esvazia o que tem no input, limpa o que foi digitado
        renderTarefas()
        salvardado()
    }
}

buttonElement.onclick = adicionarTarefas // comando que manda, que ao ser clicado o botão execute a função.

function deletarTarefa(posicao){
    tarefas.splice(posicao, 1)
    renderTarefas()
    salvardado()
}

function salvardado(){
    localStorage.setItem("@listaTarefas", JSON.stringify(tarefas))
}