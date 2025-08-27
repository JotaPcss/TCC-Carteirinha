// Função principal que inicia o aplicativo
document.addEventListener('DOMContentLoaded', () => {
    // Simula o carregamento de dados da API
    const alunoData = buscarDadosAluno();
    
    if(alunoData) {
        preencherDados(alunoData);
        carregarImagens(alunoData);
    } else {
        mostrarErro();
    }
});

// Simula uma chamada à API
function buscarDadosAluno() {
    // Em um caso real, substituir por fetch() ou axios
    return {
        nome: "Ana Clara Souza",
        curso: "Medicina",
        nascimento: "22/07/2001",
        matricula: "2024MED456",
        foto: "https://exemplo.com/fotos/ana.jpg", // URL da foto
        qrcode: "https://exemplo.com/qrcodes/ana.png" // URL do QRCode
    };
}

/*  async function buscarDadosAluno() {
    try {
        const response = await fetch('https://sua-api.com/aluno/123');
        if(!response.ok) throw new Error('Erro na API');
        return await response.json();
    } catch(error) {
        console.error('Erro:', error);
        return null;
    }
}
*/

// Preenche os dados textuais
function preencherDados(dados) {
    document.getElementById('nome').textContent = dados.nome;
    document.getElementById('curso').textContent = dados.curso;
    document.getElementById('nascimento').textContent = dados.nascimento;
    document.getElementById('matricula').textContent = dados.matricula;
}

// Carrega as imagens dinamicamente
function carregarImagens(dados) {
    const fotoContainer = document.querySelector('.foto-aluno');
    const qrContainer = document.querySelector('.qrcode');

    // Criar elementos img
    const foto = new Image();
    const qrcode = new Image();

    // Configurar elementos
    foto.src = dados.foto;
    foto.alt = 'Foto do aluno';
    foto.classList.add('foto-real');
    
    qrcode.src = dados.qrcode;
    qrcode.alt = 'QR Code';
    qrcode.classList.add('qrcode-real');

    // Substituir placeholders
    fotoContainer.replaceWith(foto);
    qrContainer.replaceWith(qrcode);
}

// Tratamento de erros
function mostrarErro() {
    const card = document.querySelector('.card');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'erro';
    errorDiv.innerHTML = `
        <p>⚠️ Não foi possível carregar os dados</p>
        <button onclick="location.reload()">Tentar novamente</button>
    `;
    card.innerHTML = '';
    card.appendChild(errorDiv);
}

// Estilos dinâmicos podem ser adicionados aqui se necessário