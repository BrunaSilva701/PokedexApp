# Tela 1 — Pokémon Aleatório
1. Apresentar um botão com o texto 
“Buscar Pokémon”. 

2. Ao clicar no botão, sortear um número inteiro entre 1 e 100. 

3. Consultar o endpoint https://pokeapi.co/api/v2/pokemon/{id} usando o ID sorteado.

4. Exibir, após a resposta da API:
imagem oficial do Pokémon (sprite);
nome;
peso.

5. O peso retornado pela API está em hectogramas. Converter para quilogramas dividindo o valor por 10 e exibir com a unidade kg.

6. Enquanto a consulta estiver sendo realizada, informar ao usuário que os dados estão sendo carregados.

7. Tratar falhas de conexão ou consulta e apresentar uma mensagem amigável.

# Tela 2 — Outro Pokémon Aleatório
1. Deve ser uma segunda tela, acessível pela navegação do aplicativo (por exemplo, Tabs ou navegação configurada pelo Ionic).

2. Possuir um botão “Buscar Outro Pokémon”
.
3. Ao clicar, sortear um novo ID entre 1 e 100 e consultar a mesma API.

4. Exibir imagem, nome e peso em quilogramas, seguindo o mesmo padrão da Tela 1.

5. A Tela 2 deve possuir seus próprios dados de exibição; a consulta nela não deve simplesmente reaproveitar o Pokémon mostrado na Tela 1.

6. Incluir estado de carregamento e tratamento de erro.