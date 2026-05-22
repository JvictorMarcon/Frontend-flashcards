const API_URL = "https://backend-flashcards.vercel.app/generate";

// Elementos do DOM
const form = document.getElementById('flashcardForm');
const generateBtn = document.getElementById('generateBtn');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const flashcardsContainer = document.getElementById('flashcardsContainer');
const flashcardsGrid = document.getElementById('flashcardsGrid');
const flashcardTitle = document.getElementById('flashcardTitle');
const flashcardDescription = document.getElementById('flashcardDescription');
const stats = document.getElementById('stats');

// Estado global
let currentFlashcards = [];

// Função para mostrar erro
function mostrarErro(mensagem) {
    errorText.innerText = mensagem;
    errorMessage.classList.remove('hidden');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}

// Função para limpar flashcards
function limparFlashcards() {
    flashcardsGrid.innerHTML = '';
    stats.innerHTML = '';
    currentFlashcards = [];
}

// Função para atualizar estatísticas
function atualizarStats() {
    stats.innerHTML = `
        <span class="apple-badge text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            ${currentFlashcards.length} flashcards
        </span>
        <button id="resetAllBtn" class="apple-badge text-gray-400 hover:text-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium transition-all inline-flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            Resetar
        </button>
    `;
    
    const resetAllBtn = document.getElementById('resetAllBtn');
    if (resetAllBtn) {
        resetAllBtn.addEventListener('click', () => {
            if (confirm('Tem certeza que deseja remover todos os flashcards?')) {
                limparFlashcards();
                flashcardsContainer.classList.add('hidden');
            }
        });
    }
}

// Função para ajustar altura uniforme dos cards
function ajustarAlturaUniforme() {
    const cards = document.querySelectorAll('.flashcard');
    if (cards.length === 0) return;
    
    let maxHeight = 360;
    
    cards.forEach(card => {
        const frontDiv = card.querySelector('.flashcard-front');
        const backDiv = card.querySelector('.flashcard-back');
        const innerDiv = card.querySelector('.flashcard-inner');
        
        if (frontDiv) frontDiv.style.height = 'auto';
        if (backDiv) backDiv.style.height = 'auto';
        if (innerDiv) innerDiv.style.height = 'auto';
        card.style.height = 'auto';
    });
    
    void document.body.offsetHeight;
    
    cards.forEach(card => {
        const frontDiv = card.querySelector('.flashcard-front');
        const backDiv = card.querySelector('.flashcard-back');
        
        const frontHeight = frontDiv ? frontDiv.scrollHeight : 0;
        const backHeight = backDiv ? backDiv.scrollHeight : 0;
        const cardMaxHeight = Math.max(frontHeight, backHeight);
        
        if (cardMaxHeight > maxHeight) {
            maxHeight = cardMaxHeight;
        }
    });
    
    maxHeight = Math.max(maxHeight + 20, 380);
    
    cards.forEach(card => {
        const frontDiv = card.querySelector('.flashcard-front');
        const backDiv = card.querySelector('.flashcard-back');
        const innerDiv = card.querySelector('.flashcard-inner');
        
        if (frontDiv) {
            frontDiv.style.height = `${maxHeight}px`;
            frontDiv.style.maxHeight = `${maxHeight}px`;
        }
        if (backDiv) {
            backDiv.style.height = `${maxHeight}px`;
            backDiv.style.maxHeight = `${maxHeight}px`;
        }
        if (innerDiv) {
            innerDiv.style.height = `${maxHeight}px`;
            innerDiv.style.minHeight = `${maxHeight}px`;
        }
        card.style.height = `${maxHeight}px`;
        card.style.minHeight = `${maxHeight}px`;
    });
}

// Função para criar HTML do flashcard
function criarFlashcardHTML(flashcard, index, totalCards) {
    return `
        <div class="flashcard group" data-index="${index}" style="height: auto; min-height: 360px;">
            <div class="flashcard-inner" style="height: 100%; min-height: 360px;">
                <div class="flashcard-front" style="overflow-y: auto; display: flex; flex-direction: column; height: 100%;">
                    <div class="absolute top-5 right-5 text-gray-500 text-xs font-medium z-10">${index + 1}/${totalCards}</div>
                    <div class="flex-grow flex flex-col justify-center px-2">
                        <div class="inline-flex justify-center mb-5">
                            <div class="w-14 h-14 rounded-full flex items-center justify-center" style="background: rgba(139, 92, 246, 0.15);">
                                <svg class="w-7 h-7 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                        </div>
                        <h3 class="text-xl font-semibold text-white mb-4 tracking-tight">Pergunta</h3>
                        <div class="text-gray-300 text-base leading-relaxed flashcard-content">
                            ${escapeHtml(flashcard.pergunta)}
                        </div>
                    </div>
                    <div class="absolute bottom-5 left-0 right-0 text-center">
                        <span class="text-gray-500 text-xs font-light">👆 Clique para virar</span>
                    </div>
                </div>
                <div class="flashcard-back" style="overflow-y: auto; display: flex; flex-direction: column; height: 100%;">
                    <div class="absolute top-5 right-5 text-gray-500 text-xs font-medium z-10">${index + 1}/${totalCards}</div>
                    <div class="flex-grow flex flex-col justify-center px-2">
                        <div class="inline-flex justify-center mb-5">
                            <div class="w-14 h-14 rounded-full flex items-center justify-center" style="background: rgba(139, 92, 246, 0.15);">
                                <svg class="w-7 h-7 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                            </div>
                        </div>
                        <h3 class="text-xl font-semibold text-white mb-4 tracking-tight">Resposta</h3>
                        <div class="text-gray-300 text-base leading-relaxed flashcard-content">
                            ${escapeHtml(flashcard.resposta)}
                        </div>
                    </div>
                    <div class="absolute bottom-5 left-0 right-0 text-center">
                        <button class="delete-card bg-red-500/15 hover:bg-red-500/25 text-red-300 px-4 py-1.5 rounded-lg text-sm font-medium transition-all backdrop-blur-sm">
                            🗑️ Excluir
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Função auxiliar para escapar HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Função para processar texto
function processarTexto(texto) {
    if (!texto) return '';
    
    if (texto.length > 200) {
        texto = texto.replace(/([.!?])\s+/g, '$1<br><br>');
        texto = texto.replace(/(\d+\.\s+)/g, '<br>$1');
        texto = texto.replace(/([•\-*]\s+)/g, '<br>$1');
    }
    
    return texto;
}

// Função para renderizar todos os flashcards
function renderizarFlashcards() {
    if (!currentFlashcards || currentFlashcards.length === 0) {
        flashcardsContainer.classList.add('hidden');
        return;
    }
    
    flashcardsGrid.innerHTML = '';
    const totalCards = currentFlashcards.length;
    
    currentFlashcards.forEach((flashcard, index) => {
        const flashcardProcessado = {
            ...flashcard,
            pergunta: processarTexto(flashcard.pergunta),
            resposta: processarTexto(flashcard.resposta)
        };
        
        const flashcardDiv = document.createElement('div');
        flashcardDiv.innerHTML = criarFlashcardHTML(flashcardProcessado, index, totalCards);
        const cardElement = flashcardDiv.firstElementChild;
        
        cardElement.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-card') || 
                e.target.parentElement?.classList.contains('delete-card')) {
                return;
            }
            cardElement.classList.toggle('flipped');
        });
        
        const deleteBtn = cardElement.querySelector('.delete-card');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm('Remover este flashcard?')) {
                    currentFlashcards.splice(index, 1);
                    if (currentFlashcards.length === 0) {
                        flashcardsContainer.classList.add('hidden');
                    } else {
                        renderizarFlashcards();
                        atualizarStats();
                    }
                }
            });
        }
        
        flashcardsGrid.appendChild(cardElement);
    });
    
    setTimeout(() => {
        ajustarAlturaUniforme();
    }, 50);
    
    atualizarStats();
    flashcardsContainer.classList.remove('hidden');
}

// Função principal para gerar flashcards
async function gerarFlashcards(event) {
    event.preventDefault();
    
    const subject = document.getElementById('subject').value;
    const amount = parseInt(document.getElementById('amount').value);
    const content = document.getElementById('content').value.trim();
    
    if (!content) {
        mostrarErro('Por favor, descreva o conteúdo que você quer estudar.');
        return;
    }
    
    // Esconder container de flashcards e mostrar loading
    flashcardsContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loading.classList.remove('hidden');
    generateBtn.disabled = true;
    
    console.log('Loading visível:', !loading.classList.contains('hidden')); // Debug
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                subject: subject,
                content: content,
                amount: amount
            })
        });
        
        const data = await response.json();
        
        if (data.status === "success") {
            flashcardTitle.innerHTML = `🎴 Flashcards de ${data.subject}`;
            flashcardDescription.innerHTML = `📚 Conteúdo: ${data.content} | 📋 ${data.amount} flashcards gerados`;
            
            if (data.dados_flashcards && data.dados_flashcards.flashcards) {
                currentFlashcards = data.dados_flashcards.flashcards;
                renderizarFlashcards();
            } else {
                mostrarErro('Formato de resposta inválido da API.');
            }
        } else {
            mostrarErro(data.message || "Ocorreu um erro ao gerar os flashcards.");
        }
        
    } catch (error) {
        console.error('Erro detalhado:', error);
        mostrarErro(`Erro de conexão: ${error.message}. Verifique se o servidor está rodando em ${API_URL}`);
    } finally {
        loading.classList.add('hidden');
        generateBtn.disabled = false;
        
        if (flashcardsContainer && !flashcardsContainer.classList.contains('hidden')) {
            flashcardsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// Eventos
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (currentFlashcards.length > 0) {
            ajustarAlturaUniforme();
        }
    }, 250);
});

form.addEventListener('submit', gerarFlashcards);
flashcardsContainer.classList.add('hidden');

// Ctrl+Enter para gerar
document.getElementById('content').addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        gerarFlashcards(new Event('submit'));
    }
});

// Debug - verificar se o loading existe no DOM
console.log('Loading element:', loading);
console.log('Loading classes:', loading.classList);