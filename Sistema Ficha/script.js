let alunos = [];
let alunosComFicha = [];
let totalFichas = 25;

function cadastrarAluno() {
  const nome = document.getElementById("nomeAluno").value.trim();
  if (nome === "") {
    alert("Digite o nome do aluno!");
    return;
  }

  alunos.push(nome);
  atualizarLista();
  document.getElementById("nomeAluno").value = "";
}

function atualizarLista() {
  const lista = document.getElementById("listaAlunos");
  lista.innerHTML = "";
  alunos.forEach((aluno, i) => {
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${aluno}`;
    lista.appendChild(li);
  });
}

function distribuirFicha() {
  if (totalFichas <= 0) {
    alert("Não há mais fichas!");
    return;
  }

  if (alunos.length === 0) {
    alert("Cadastre pelo menos um aluno!");
    return;
  }

  const aluno = alunos.shift(); 
  alunosComFicha.push(aluno);
  totalFichas--;

  atualizarLista();
  atualizarFichas();
  atualizarAlunosComFicha();
}

function atualizarFichas() {
  document.getElementById("fichasRestantes").textContent = totalFichas;
}

function atualizarAlunosComFicha() {
  const lista = document.getElementById("alunosComFichas");
  lista.innerHTML = "";
  alunosComFicha.forEach((aluno, i) => {
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${aluno}`;
    lista.appendChild(li);
  });
}

function sortearFichas() {
  if (totalFichas <= 0) {
    alert("Não sobraram fichas para sortear!");
    return;
  }

  if (alunos.length === 0) {
    alert("Não há alunos cadastrados!");
    return;
  }

  for (let i = 0; i < totalFichas; i++) {
    const sorteado = Math.floor(Math.random() * alunos.length);
    const aluno = alunos[sorteado]; 
    alunosComFicha.push(aluno + " (extra)");
  }

  totalFichas = 0;
  atualizarFichas();
  atualizarAlunosComFicha();
}
