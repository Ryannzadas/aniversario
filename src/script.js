document.addEventListener('DOMContentLoaded', () => {
    const flowerContainer = document.querySelector('.flower-container');
    const flowers = ['🌸', '🌺', '🌷', '🌹', '💐', '🌼']; // Tipos de flores
    const numberOfFlowers = 30; // Quantidade de flores na tela ao mesmo tempo

    for (let i = 0; i < numberOfFlowers; i++) {
        createFlower();
    }

    function createFlower() {
        const flower = document.createElement('div');
        flower.classList.add('flower');

        // Escolhe uma flor aleatória do array
        flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];

        // Posição horizontal aleatória
        flower.style.left = `${Math.random() * 100}vw`;

        // Tamanho aleatório
        flower.style.fontSize = `${Math.random() * 1.5 + 1}rem`;

        // Duração da animação aleatória (entre 8 e 15 segundos)
        const duration = Math.random() * 7 + 8;
        flower.style.animationDuration = `${duration}s`;

        // Atraso para começar a animação (para não subirem todas juntas)
        flower.style.animationDelay = `${Math.random() * 5}s`;

        flowerContainer.appendChild(flower);

        // Remove a flor depois que a animação acaba para não sobrecarregar a página
        setTimeout(() => {
            flower.remove();
            // E cria uma nova para manter o fluxo
            createFlower();
        }, (duration + 5) * 1000); // Adiciona o delay ao tempo de remoção
    }
});