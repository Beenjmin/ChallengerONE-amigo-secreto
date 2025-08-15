# Amigo Secreto – JS Challenger

Este projeto é um pequeno **desafio de lógica de programação em JavaScript**, onde o objetivo é permitir que o usuário adicione nomes de amigos e, ao final, sorteie aleatoriamente um deles como “amigo secreto”.

## Funcionalidades

- Permitir que o usuário digite nomes em um campo de input e os adicione a uma lista de visualização.  
- Evitar que o campo seja adicionado vazio, exibindo um alerta caso tente.  
- Sortear aleatoriamente um dos nomes cadastrados ao clicar no botão “Sortear amigo”.  
- Exibir o resultado do sorteio de forma clara para o usuário.  
- Garantir que os nomes previamente adicionados desapareçam da lista ao realizar o sorteio, mantendo apenas o resultado.

## Tecnologias Utilizadas

- **HTML5** – estrutura da página e elementos de interação.  
- **CSS3** – estilo visual da página (tipografia, cores, layout).  
- **JavaScript (Vanilla JS)** – toda a lógica de adicionar nomes, armazenar em array e sortear aleatoriamente.  

## Estrutura do Projeto

- `index.html` – contém a estrutura da página, os campos de input, botões e áreas de exibição da lista e do resultado.  
- `style.css` – define o estilo da página, layout e responsividade.  
- `app.js` – contém toda a lógica em JavaScript:
  - Adicionar nomes ao array (`arrayNomesAmigos`).  
  - Exibir nomes adicionados na lista visível ao usuário.  
  - Limpar o campo de input após adicionar o nome.  
  - Sortear um nome aleatoriamente e exibir o resultado.  

## Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno.  
2. Digite o nome de um amigo no campo de input e clique em **Adicionar**.  
3. Repita o processo para quantos amigos quiser incluir.  
4. Clique no botão **Sortear amigo** para escolher aleatoriamente um nome da lista.  
5. O resultado aparecerá abaixo do botão, substituindo a lista de nomes visíveis.

## Observações
 
- Nenhum framework ou biblioteca externa foi utilizado para a lógica; todo o comportamento é feito com **JavaScript puro**.  
