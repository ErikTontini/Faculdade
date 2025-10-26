document.addEventListener('DOMContentLoaded', () => {


    const container = document.getElementById('detalhe-container');

    const urlParams = new URLSearchParams(window.location.search);
    const pokemonId = urlParams.get('id');
    const pokemonEncontrado = pokemons.find(p => p.id == pokemonId);

  
    if (pokemonEncontrado) {
        
        const tiposHtml = pokemonEncontrado.tipo
            .map(tipoNome => `<span class="tipo ${tipoNome.toLowerCase()}">${tipoNome}</span>`)
            .join('');

        // Cria o HTML do card de detalhe
        const detalheHTML = `
            <div class="detalhe-card">
                <h1>${pokemonEncontrado.nome} (ID: #${pokemonEncontrado.id})</h1>
                
                <img src="${pokemonEncontrado.imagemUrl}" alt="${pokemonEncontrado.nome}">
                
                <div class="tipos-container">
                    ${tiposHtml}
                </div>
                
                <div class="descricao">
                    <h2>Descrição</h2>
                    <p>${pokemonEncontrado.descricao}</p>
                </div>

                <a href="pokedex.html" class="botao-voltar-detalhes">Voltar para Pokedex</a>
            </div>
        `;
        
        //Insere o HTML na página
        container.innerHTML = detalheHTML;

    } else {
        container.innerHTML = `
            <div class="detalhe-card erro">
                <h1>Pokémon não encontrado!</h1>
                <p>O Pokémon com ID ${pokemonId} não existe no nosso banco de dados.</p>
                <a href="pokedex.html" class="botao-voltar-detalhes">Voltar para Pokedex</a>
            </div>
        `;
    }
});