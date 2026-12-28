[dados.js](https://github.com/user-attachments/files/36940290/dados.js)
[README.md](https://github.com/user-attachments/files/36940204/README.md)
# Website do A.R.C. São Vicente Pereir
Website do clube de futebol **A.R.C. São Vicente Pereira** (Associação Recreativa e Cultural de São Vicente Pereira), de São Vicente de Pereira Jusã, Ovar, fundado em 1976.

Projeto desenvolvido no âmbito do **Módulo 16 – Projeto de Software** do Curso Profissional Técnico de Gestão e Programação de Sistemas Informáticos (PAP).

## O que o site mostra

- **Início:** último resultado, próximo jogo e classificação da equipa sénior
- **O Clube:** ficha do clube, campo e contactos
- **Sénior:** plantel de seniores e Sub-23, jogos e classificações
- **Formação:** sete escalões (Sub-19 a Sub-6), cada um com a sua página
- **Jogos:** todos os jogos, com filtros por equipa e competição, por ordem
- **Classificações:** tabelas de 7 competições
- **Notícias, Galeria e Contactos**

## Tecnologias

HTML, CSS e JavaScript, sem bibliotecas externas. É uma aplicação de página única com navegação por *hash* (`#jogos`, `#formacao-sub19`...).

## Como abrir o site

1. Descarregar ou clonar o repositório:
   ```bash
   git clone https://github.com/<utilizador>/<repositorio>.git
   ```
2. Abrir o ficheiro `index.html` no navegador (Chrome, Edge ou Firefox).

Não é preciso instalar nada nem ter Internet.

## Estrutura do projeto

| Ficheiro | Função |
|---|---|
| `index.html` | Estrutura da página (cabeçalho, zona principal, rodapé) |
| `style.css` | Aspeto: cores do clube, cartões, tabelas, modo escuro, ecrãs pequenos |
| `dados.js` | Jogos, classificações, plantéis, escalões e notícias |
| `imagens.js` | Emblema e fotografias embutidos em base64 |
| `app.js` | Funções auxiliares, páginas e navegação |

## Como atualizar os dados

Todos os dados estão em `dados.js`. Para atualizar um resultado, alterar os campos `res` e `est` do jogo na lista `JOGOS`. Para acrescentar uma notícia, juntar um bloco à lista `NOTICIAS`.

## Estado do projeto

Protótipo funcional do *front-end* (TP1). Previsto para a fase seguinte:

- [ ] Fotografias de equipas e jogadores, com autorização
- [ ] Jogos e classificações dos escalões Sub-10, Sub-8 e Sub-6

## Proteção de dados

Dos atletas menores de idade são publicados apenas o primeiro e o último nome. Não são publicadas datas de nascimento nem fotografias sem autorização dos encarregados de educação.

## Fontes dos dados

Federação Portuguesa de Futebol (resultados.fpf.pt), AFA TV, Zerozero e fotografias e emblema fornecidos pelo clube.

## Autor
[app.js](https://github.com/user-attachments/files/36940291/app.js)
[imagens.js](https://github.com/user-attachments/files/36940294/imagens.js)
[index.html](https://github.com/user-attachments/files/36940293/index.html)
[style.css](https://github.com/user-attachments/files/36940292/style.css)

Rodrigo Silva, 12.º G, Agrupamento de Escolas Dr. Serafim Leite, ano letivo 2026/2027.


