const translations = {
    fr: {
        mainTitle: "Analyseur de Financement",
        subTitle: "Obtenez une évaluation de crédit automatisée en propulsant vos bilans à travers notre Agent IA hyper-analytique.",
        step1Title: "1. SOUMETTRE LE DOSSIER",
        apiKeyLabel: "🔑 Votre Clé API (Optionnelle si code interne) :",
        companyLabel: "Nom de l'entreprise étudiée",
        companyPlaceholder: "Ex: TechNova Inc.",
        filesLabel: "Comptes annuels (PDF / Excel)",
        dropText: "Glisser-déposer un document ou cliquer",
        analyzeBtn: "Lancer l'Analyse Agentique",
        step2Title: "2. DIAGNOSTIC CRÉDIT (IA)",
        waitingText: "En attente d'un dossier à analyser...",
        loadingText: "Analyse approfondie en cours...",
        chatTitle: "Ask the AI Analyst",
        welcomeMessage: "Bonjour, je suis l'Agent Virtuel certifié en analyse de risques. Que souhaitez-vous examiner en détail ?",
        chatPlaceholder: "Question sur les bilans...",
        sendBtn: "ENVOYER",
        errorNoKey: "Veuillez entrer une clé API Google Gemini valide.",
        errorNoFiles: "Veuillez sélectionner au moins un fichier pour l'analyse.",
        errorTooManyFiles: "Vous ne pouvez sélectionner qu'un maximum de 3 fichiers.",
        sysPromptFormat: `Tu es un expert en analyse financière et risque de crédit. Analyse le dossier de l'entreprise : {company}.
Tu dois calculer et extraire si possible : 
1. Ratio de liquidité
2. Rendement (Rentabilité)
3. Capacité de remboursement
4. Solidité des actionnaires (si le bilan personnel est fourni)

Pour chaque ratio ou point analysé, entoure le résultat avec l'une de ces balises pour indiquer s'il est bon (vert), moyen (orange), ou mauvais (rouge) :
<span class="badge green">Valeur</span>, <span class="badge orange">Valeur</span>, ou <span class="badge red">Valeur</span>.

Ensuite, tu dois obligatoirement inclure l'une de ces trois balises exactes dans ton texte pour annoncer ta décision :
<div class="decision green">✅ DÉCISION : ACCEPTER</div>
<div class="decision red">❌ DÉCISION : REFUSER</div>
<div class="decision orange">⚠️ DÉCISION : SOUS CONDITIONS</div>

Explique ensuite en détail pourquoi. 
IMPORTANT : Tu dois impérativement rédiger toute ton analyse, tes explications et ton rapport final en FRANÇAIS, même si les documents fournis sont dans une autre langue.
Formate ta réponse en Markdown.`
    },
    en: {
        mainTitle: "Financing Analyzer",
        subTitle: "Get an automated credit assessment by powering your balance sheets through our hyper-analytical AI Agent.",
        step1Title: "1. SUBMIT APPLICATION",
        apiKeyLabel: "🔑 Your API Key (Optional if internal code):",
        companyLabel: "Company Name",
        companyPlaceholder: "Ex: TechNova Inc.",
        filesLabel: "Annual Accounts (PDF / Excel)",
        dropText: "Drag and drop a document or click",
        analyzeBtn: "Launch Agentic Analysis",
        step2Title: "2. CREDIT DIAGNOSTIC (AI)",
        waitingText: "Waiting for an application to analyze...",
        loadingText: "In-depth analysis in progress...",
        chatTitle: "Ask the AI Analyst",
        welcomeMessage: "Hello, I am the Virtual Agent certified in risk analysis. What would you like to examine in detail?",
        chatPlaceholder: "Question about the balance sheets...",
        sendBtn: "SEND",
        errorNoKey: "Please enter a valid Google Gemini API key.",
        errorNoFiles: "Please select at least one file for analysis.",
        errorTooManyFiles: "You can only select a maximum of 3 files.",
        sysPromptFormat: `You are a financial analysis and credit risk expert. Analyze the file for the company: {company}.
You must calculate and extract if possible:
1. Liquidity ratio
2. Profitability (Yield)
3. Repayment capacity
4. Shareholders' financial strength (if personal balance sheet provided)

For each ratio or point analyzed, wrap the result in one of these HTML tags to indicate if it's good (green), average (orange), or bad (red):
<span class="badge green">Value</span>, <span class="badge orange">Value</span>, or <span class="badge red">Value</span>.

Then, you must strictly include one of these exact HTML tags to announce your decision:
<div class="decision green">✅ DECISION: ACCEPT</div>
<div class="decision red">❌ DECISION: REJECT</div>
<div class="decision orange">⚠️ DECISION: ACCEPT WITH CONDITIONS</div>

Then explain why in detail. 
IMPORTANT: You MUST write your entire analysis, explanations, and final report in ENGLISH, regardless of the language of the provided documents.
Format your response in Markdown.`
    },
    es: {
        mainTitle: "Analizador de Financiamiento",
        subTitle: "Obtenga una evaluación crediticia automatizada impulsando sus balances a través de nuestro Agente de IA hiperanalítico.",
        step1Title: "1. ENVIAR EXPEDIENTE",
        apiKeyLabel: "🔑 Su Clave API (Opcional si es código interno):",
        companyLabel: "Nombre de la empresa",
        companyPlaceholder: "Ej: TechNova Inc.",
        filesLabel: "Cuentas Anuales (PDF / Excel)",
        dropText: "Arrastre y suelte un documento o haga clic",
        analyzeBtn: "Iniciar Análisis Agéntico",
        step2Title: "2. DIAGNÓSTICO DE CRÉDITO (IA)",
        waitingText: "Esperando un expediente para analizar...",
        loadingText: "Análisis en profundidad en curso...",
        chatTitle: "Ask the AI Analyst",
        welcomeMessage: "Hola, soy el Agente Virtual certificado en análisis de riesgos. ¿Qué desea examinar en detalle?",
        chatPlaceholder: "Pregunta sobre los balances...",
        sendBtn: "ENVIAR",
        errorNoKey: "Por favor, introduzca una clave API de Google Gemini válida.",
        errorNoFiles: "Por favor, seleccione al menos un archivo para el análisis.",
        errorTooManyFiles: "Solo puede seleccionar un máximo de 3 archivos.",
        sysPromptFormat: `Eres un experto en análisis financiero y riesgo crediticio. Analiza el expediente de la empresa: {company}.
Debes calcular y extraer si es posible:
1. Ratio de liquidez
2. Rentabilidad (Rendimiento)
3. Capacidad de reembolso
4. Solidez financiera de los accionistas (si se proporciona el balance personal)

Para cada ratio o punto analizado, envuelve el resultado con una de estas etiquetas para indicar si es bueno (verde), medio (naranja) o malo (rojo):
<span class="badge green">Valor</span>, <span class="badge orange">Valor</span>, o <span class="badge red">Valor</span>.

Luego, debes incluir obligatoriamente una de estas tres etiquetas HTML exactas para anunciar tu decisión:
<div class="decision green">✅ DECISIÓN: ACEPTAR</div>
<div class="decision red">❌ DECISIÓN: RECHAZAR</div>
<div class="decision orange">⚠️ DECISIÓN: ACEPTAR CON CONDICIONES</div>

Luego explica detalladamente por qué. 
IMPORTANTE: Debes escribir todo tu análisis, explicaciones y el informe final en ESPAÑOL, independientemente del idioma de los documentos proporcionados.
Formatea tu respuesta en Markdown.`
    }
};

let currentLang = 'fr';
let uploadedFiles = [];
let fileContents = []; // Array of objects { mimeType, data, isText, textContent }
let chatHistory = [];

// DOM Elements
const langSelect = document.getElementById('langSelect');
const apiKeyInput = document.getElementById('apiKey');
const companyInput = document.getElementById('companyName');
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');

const dropZoneS = document.getElementById('dropZoneShareholders');
const fileInputS = document.getElementById('fileInputShareholders');
const fileListS = document.getElementById('fileListShareholders');

const loanAmountInput = document.getElementById('loanAmount');
const loanRateInput = document.getElementById('loanRate');
const loanTermInput = document.getElementById('loanTerm');

const analyzeBtn = document.getElementById('analyzeBtn');
const resultsArea = document.getElementById('resultsArea');
const waitingText = document.getElementById('waitingText');
const loadingIndicator = document.getElementById('loadingIndicator');
const analysisContent = document.getElementById('analysisContent');

// Chatbot Elements
const chatbot = document.getElementById('chatbot');
const chatbotHeader = document.getElementById('chatbotHeader');
const collapseBtn = document.getElementById('collapseBtn');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const exportBtn = document.getElementById('exportBtn');

// Initialize Language
function applyTranslations(lang) {
    currentLang = lang;
    const t = translations[lang];
    
    document.getElementById('mainTitle').textContent = t.mainTitle;
    document.getElementById('subTitle').textContent = t.subTitle;
    document.getElementById('step1Title').textContent = t.step1Title;
    document.getElementById('apiKeyLabel').textContent = t.apiKeyLabel;
    document.getElementById('companyLabel').textContent = t.companyLabel;
    companyInput.placeholder = t.companyPlaceholder;
    document.getElementById('filesLabel').textContent = currentLang==='en' ? "Company annual accounts" : (currentLang==='es' ? "Cuentas anuales de la empresa" : "Comptes annuels de l'entreprise");
    document.getElementById('dropText').textContent = t.dropText;
    document.getElementById('shareholdersLabel').textContent = currentLang==='en' ? "Shareholders' personal balance sheet (Optional)" : (currentLang==='es' ? "Balance personal de los accionistas (Opcional)" : "Bilan personnel des actionnaires (Optionnel)");
    document.getElementById('dropTextShareholders').textContent = t.dropText;
    
    document.getElementById('simTitle').textContent = currentLang==='en' ? "Loan Simulation (Optional)" : (currentLang==='es' ? "Simulación de Préstamo (Opcional)" : "Simulation du Prêt (Optionnel)");
    document.getElementById('loanAmountLabel').textContent = currentLang==='en' ? "Amount ($)" : (currentLang==='es' ? "Monto ($)" : "Montant ($)");
    document.getElementById('loanRateLabel').textContent = currentLang==='en' ? "Rate (%)" : (currentLang==='es' ? "Tasa (%)" : "Taux (%)");
    document.getElementById('loanTermLabel').textContent = currentLang==='en' ? "Term (Yrs)" : (currentLang==='es' ? "Plazo (Años)" : "Durée (Ans)");

    analyzeBtn.textContent = t.analyzeBtn;
    document.getElementById('step2Title').textContent = t.step2Title;
    waitingText.textContent = t.waitingText;
    document.getElementById('loadingText').textContent = t.loadingText;
    document.getElementById('chatTitle').textContent = t.chatTitle;
    document.getElementById('welcomeMessage').textContent = t.welcomeMessage;
    chatInput.placeholder = t.chatPlaceholder;
    sendBtn.textContent = t.sendBtn;
    
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.textContent = currentLang==='en' ? "💾 Download Report" : (currentLang==='es' ? "💾 Descargar Informe" : "💾 Télécharger le rapport");
    }
}

langSelect.addEventListener('change', (e) => applyTranslations(e.target.value));

// File Drag & Drop Logic
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => handleFiles(e.target.files));
fileInputS.addEventListener('change', (e) => handleFiles(e.target.files));

// Support for pasting files (Ctrl+V)
document.addEventListener('paste', (e) => {
    if (e.clipboardData && e.clipboardData.files.length > 0) {
        handleFiles(e.clipboardData.files);
    }
});

// Dropzone Shareholders
dropZoneS.addEventListener('click', () => fileInputS.click());
dropZoneS.addEventListener('dragover', (e) => { e.preventDefault(); dropZoneS.classList.add('dragover'); });
dropZoneS.addEventListener('dragleave', () => dropZoneS.classList.remove('dragover'));
dropZoneS.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZoneS.classList.remove('dragover');
    handleFiles(e.dataTransfer.files, true);
});

function handleFiles(files, isShareholder = false) {
    const t = translations[currentLang];
    const newFiles = Array.from(files);
    
    if (uploadedFiles.length + newFiles.length > 3) {
        alert(t.errorTooManyFiles);
        return;
    }

    uploadedFiles = [...uploadedFiles, ...newFiles];
    renderFileList();
    processFiles(newFiles);
}

function renderFileList() {
    fileList.innerHTML = '';
    fileListS.innerHTML = '';
    uploadedFiles.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <span>📄 ${file.name}</span>
            <span class="remove-file" onclick="removeFile(${index})">X</span>
        `;
        // Put the file in the right list based on if it's the last one or we just put them all together
        // For simplicity, we just put everything in the main list visually, but to be clean:
        fileList.appendChild(item);
    });
}

window.removeFile = function(index) {
    uploadedFiles.splice(index, 1);
    fileContents.splice(index, 1);
    renderFileList();
}

async function processFiles(files) {
    for (let file of files) {
        const ext = file.name.split('.').pop().toLowerCase();
        
        if (ext === 'pdf') {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target.result.split(',')[1];
                fileContents.push({ isText: false, mimeType: 'application/pdf', data: base64, name: file.name });
            };
            reader.readAsDataURL(file);
        } else if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target.result.split(',')[1];
                let mimeType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
                fileContents.push({ isText: false, mimeType: mimeType, data: base64, name: file.name });
            };
            reader.readAsDataURL(file);
        } else if (ext === 'xlsx' || ext === 'xls') {
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, {type: 'array'});
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const csv = XLSX.utils.sheet_to_csv(firstSheet);
                fileContents.push({ isText: true, textContent: `Données de ${file.name}:\n${csv}`, name: file.name });
            };
            reader.readAsArrayBuffer(file);
        } else if (ext === 'csv') {
            const reader = new FileReader();
            reader.onload = (e) => {
                fileContents.push({ isText: true, textContent: `Données de ${file.name}:\n${e.target.result}`, name: file.name });
            };
            reader.readAsText(file);
        }
    }
}

// API Call Logic
async function callGeminiAPI(prompt, isChat = false, onChunk = null) {
    const apiKey = apiKeyInput.value.trim();
    const t = translations[currentLang];
    
    if (!apiKey) {
        alert(t.errorNoKey);
        return null;
    }

    const modelName = 'gemini-2.5-flash';
    const endpoint = onChunk ? 'streamGenerateContent?alt=sse' : 'generateContent';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:${endpoint}&key=${apiKey}`;

    let parts = [];

    // For the main analysis, include files
    if (!isChat) {
        fileContents.forEach(fc => {
            if (fc.isText) {
                parts.push({ text: fc.textContent });
            } else {
                parts.push({
                    inlineData: {
                        mimeType: fc.mimeType,
                        data: fc.data
                    }
                });
            }
        });
        parts.push({ text: prompt });
    } else {
        // Chat mode
        parts.push({ text: prompt });
    }

    // Build contents considering history if it's chat
    let contents = [];
    if (isChat) {
        contents = [...chatHistory, { role: "user", parts: parts }];
    } else {
        contents = [{ role: "user", parts: parts }];
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        if (!onChunk) {
            const data = await response.json();
            if (data.error) throw new Error(data.error.message);
            const replyText = data.candidates[0].content.parts[0].text;
            if (isChat) {
                chatHistory.push({ role: "user", parts: parts });
                chatHistory.push({ role: "model", parts: [{text: replyText}] });
            }
            return replyText;
        } else {
            const reader = response.body.getReader();
            const decoder = new TextDecoder("utf-8");
            let replyText = "";
            let firstChunkReceived = false;
            
            while(true) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value, {stream: true});
                const lines = chunk.split('\n');
                for (let line of lines) {
                    if (line.startsWith('data: ')) {
                        if (!firstChunkReceived) {
                            loadingIndicator.classList.add('hidden');
                            firstChunkReceived = true;
                        }
                        const dataStr = line.replace('data: ', '').trim();
                        if (dataStr === '') continue;
                        try {
                            const data = JSON.parse(dataStr);
                            if (data.candidates && data.candidates[0].content) {
                                const textPart = data.candidates[0].content.parts[0].text;
                                replyText += textPart;
                                onChunk(replyText);
                            }
                        } catch (e) {}
                    }
                }
            }
            if (isChat) {
                chatHistory.push({ role: "user", parts: parts });
                chatHistory.push({ role: "model", parts: [{text: replyText}] });
            }
            return replyText;
        }
    } catch (error) {
        console.error("API Error:", error);
        alert("Erreur API: " + error.message);
        return null;
    }
}

// Main Analysis
analyzeBtn.addEventListener('click', async () => {
    const t = translations[currentLang];
    const company = companyInput.value.trim() || 'Entreprise Inconnue';
    
    if (uploadedFiles.length === 0) {
        alert(t.errorNoFiles);
        return;
    }

    resultsArea.classList.remove('empty');
    waitingText.classList.add('hidden');
    analysisContent.innerHTML = '';
    loadingIndicator.classList.remove('hidden');
    analyzeBtn.disabled = true;

    let systemPrompt = t.sysPromptFormat.replace('{company}', company);
    
    if (loanAmountInput.value && loanRateInput.value && loanTermInput.value) {
        const simEn = `\n\nLOAN SIMULATION REQUESTED: Amount=$${loanAmountInput.value}, Rate=${loanRateInput.value}%, Term=${loanTermInput.value} years. Include a "Loan Simulation" section calculating the estimated new annual debt burden and re-evaluate the repayment capacity (post-financing).`;
        const simEs = `\n\nSIMULACIÓN DE PRÉSTAMO SOLICITADA: Monto=$${loanAmountInput.value}, Tasa=${loanRateInput.value}%, Plazo=${loanTermInput.value} años. Incluye una sección "Simulación de Préstamo" calculando la nueva carga de deuda anual estimada y reevalúa la capacidad de reembolso (post-financiamiento).`;
        const simFr = `\n\nSIMULATION DE PRÊT DEMANDÉE : Montant=${loanAmountInput.value}$, Taux=${loanRateInput.value}%, Durée=${loanTermInput.value} ans. Inclus obligatoirement une section "Simulation du Prêt" qui calcule la charge annuelle estimée de la nouvelle dette et réévalue la capacité de remboursement POST-financement.`;
        
        systemPrompt += (currentLang==='en' ? simEn : (currentLang==='es' ? simEs : simFr));
    }
    
    const result = await callGeminiAPI(systemPrompt, false, (currentText) => {
        analysisContent.innerHTML = marked.parse(currentText);
    });
    
    loadingIndicator.classList.add('hidden');
    analyzeBtn.disabled = false;

    if (result) {
        exportBtn.classList.remove('hidden');
        
        // Setup initial context for chatbot
        chatHistory = [
            { role: "user", parts: [{text: systemPrompt}] },
            { role: "model", parts: [{text: result}] }
        ];
        
        // Open chatbot automatically
        chatbot.classList.remove('collapsed');
        collapseBtn.textContent = '▼';
    } else {
        waitingText.classList.remove('hidden');
        resultsArea.classList.add('empty');
    }
});

// Export logic
exportBtn.addEventListener('click', () => {
    const text = analysisContent.innerText;
    const company = companyInput.value.trim() || 'Entreprise';
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Analyse_Financiere_${company}.txt`;
    a.click();
    URL.revokeObjectURL(url);
});

// Chatbot Logic
chatbotHeader.addEventListener('click', (e) => {
    if(e.target === chatInput || e.target === sendBtn) return;
    chatbot.classList.toggle('collapsed');
    collapseBtn.textContent = chatbot.classList.contains('collapsed') ? '▲' : '▼';
});

async function handleChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add user msg to UI
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message user-message';
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Loading indicator for chat
    const aiLoading = document.createElement('div');
    aiLoading.className = 'message ai-message';
    aiLoading.innerHTML = '<span class="spinner" style="width:15px;height:15px;margin:0;display:inline-block;border-width:2px;"></span>...';
    chatMessages.appendChild(aiLoading);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    const reply = await callGeminiAPI(text, true, (currentText) => {
        aiLoading.innerHTML = marked.parse(currentText);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });

    if (!reply) {
        chatMessages.removeChild(aiLoading);
    }
}

sendBtn.addEventListener('click', handleChat);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
});

// Init
applyTranslations('fr');
