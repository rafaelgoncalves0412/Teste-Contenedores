// Dados de exemplo: Mapeie códigos de barras para conteúdos de paletes (substitua pelos seus dados reais)
const palletData = {
    '1234567890': 'Palete 001: 10 caixas de frutas, 5 kg cada, origem: Brasil',
    '0987654321': 'Palete 002: 20 unidades de eletrônicos, modelo XYZ',
    // Adicione mais aqui, ou integre com um banco de dados/API
};

function startScanner() {
    const html5QrCode = new Html5Qrcode("reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode.start(
        { facingMode: "environment" }, // Usa a câmera traseira
        config,
        (decodedText) => {
            // Código escaneado com sucesso
            const content = palletData[decodedText] || 'Palete não encontrado';
            document.getElementById('result').innerHTML = `<strong>Conteúdo do Palete:</strong> ${content}`;
            html5QrCode.stop(); // Para o escaneamento após sucesso
        },
        (errorMessage) => {
            // Ignora erros durante o escaneamento
        }
    ).catch((err) => {
        console.error("Erro ao iniciar a câmera: ", err);
        alert("Não foi possível acessar a câmera. Verifique permissões.");
    });
}