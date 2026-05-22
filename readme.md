# Flashcards Generator com IA

**Autor:** João Victor

## Sobre o Projeto

Aplicação web que utiliza IA para gerar flashcards personalizados de estudo. O usuário informa a matéria, quantidade desejada e o conteúdo a ser estudado, e o sistema retorna flashcards com perguntas e respostas gerados automaticamente.

## Tecnologias

- HTML5, CSS3, JavaScript (Vanilla)
- TailwindCSS (estilização)
- API de IA (backend Vercel)

## Funcionalidades

- 10 disciplinas disponíveis
- Geração de 1 a 20 flashcards
- Campo livre para descrever o conteúdo
- Flip 3D (pergunta/resposta)
- Excluir cards individualmente ou resetar todos
- Design Apple-style com glassmorphism
- Responsivo (mobile/desktop)
- Ctrl+Enter para envio rápido

## Estrutura
- `index.html`: Estrutura da página
- `styles.css`: Estilos personalizados
- `script.js`: Lógica de interação e comunicação com a API


## Como Executar

1. Baixe os dois arquivos no mesmo diretório
2. Abra `index.html` no navegador
3. Conectado à internet (TailwindCDN + API)

## Fluxo

Selecionar matéria/quantidade → Descrever conteúdo → IA gera flashcards → Clique nos cards para estudar

## Melhorias Implementadas

- Tratamento de erros com mensagens amigáveis
- Loading animation durante geração
- Altura uniforme dos cards
- Prevenção XSS (escape HTML)
- Debounce no resize da janela
- Confirmação antes de excluir