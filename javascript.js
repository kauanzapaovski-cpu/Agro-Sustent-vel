// Array de práticas sustentáveis
const praticas = [
    "Integração Lavoura-Pecuária-Floresta (ILPF): Combina produção de grãos, carne e madeira na mesma área, recuperando pastagens degradadas.",
    "Plantio Direto: Técnica que evita o revolvimento do solo, mantendo a palha da colheita anterior para proteger contra a erosão e reter água.",
    "Controle Biológico: Uso de inimigos naturais (como insetos benéficos ou fungos) para combater pragas, reduzindo a necessidade de defensivos químicos.",
    "Agricultura de Precisão: Uso de drones e sensores GPS para aplicar água e nutrientes apenas onde a planta realmente precisa, evitando desperdícios.",
    "Energia Solar no Campo: Instalação de painéis solares em propriedades rurais para bombear água e alimentar silos com energia limpa e renovável.",
    "Recuperação de Matas Ciliares: Plantio de árvores nativas nas margens dos rios para proteger a água do assoreamento e criar corredores ecológicos."
];

// Função para gerar uma prática aleatória
function gerarPratica() {
    const indiceAleatorio = Math.floor(Math.random() * praticas.length);
    const elementoTexto = document.getElementById('texto-pratica');
    const caixaTexto = document.getElementById('caixa-texto');
    
    // Efeito visual simples
    caixaTexto.style.opacity = 0;
    
    setTimeout(() => {
        elementoTexto.innerText = praticas[indiceAleatorio];
        caixaTexto.style.opacity = 1;
        caixaTexto.style.transition = "opacity 0.5s ease-in-out";
    }, 200);
}