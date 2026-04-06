document.getElementById('cadastroForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const dataNascimento = document.getElementById('dataNascimento').value;
    const profissao = document.getElementById('profissao').value.trim();
    const foto = document.getElementById('foto').value.trim();

    if (!nome || !dataNascimento || !profissao || !foto) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    criarCard(nome, dataNascimento, profissao, foto);

    this.reset();
});

function criarCard(nome, data, prof, foto) {
    const container = document.getElementById('containerCards');

    const dataFormatada = data.split('-').reverse().join('/');

    const cardDiv = document.createElement('div');
    cardDiv.classList.add('card');

    cardDiv.innerHTML = `
        <img src="${foto}" alt="Foto de ${nome}" onerror="this.src='https://via.placeholder.com/100'">
        <h3>${nome}</h3>
        <p><strong>Profissão:</strong> ${prof}</p>
        <p><strong>Nascimento:</strong> ${dataFormatada}</p>
    `;

    container.appendChild(cardDiv);
}