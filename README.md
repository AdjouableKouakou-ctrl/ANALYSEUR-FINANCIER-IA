# NEXUS : Agent Analyste Financier IA 🤖

Une application web autonome (Serverless) conçue pour automatiser l'analyse de risque de crédit des entreprises à l'aide de l'intelligence artificielle (Google Gemini 2.5 Flash). 

## 🚀 Fonctionnalités
- **Multimodalité** : Analyse simultanée de fichiers PDF, images, et tableurs Excel (`.xlsx`, `.csv`).
- **Analyse Agentique** : Extraction de données, calcul automatisé des ratios financiers (Liquidité, Rendement, Capacité de remboursement).
- **Décision Colorée** : Rendu clair et net du verdict (Accepter, Refuser, Sous conditions).
- **Simulateur de Prêt** : Évaluation de la nouvelle charge d'endettement post-financement.
- **Chatbot Contextuel** : Assistant virtuel intégré pour poser des questions spécifiques sur les bilans importés.
- **Trilingue** : Support complet Français, Anglais et Espagnol.

## 🛠️ Architecture Technique
Cette application est **100% Client-Side**. Elle s'exécute entièrement dans le navigateur sans nécessiter de backend, garantissant une grande facilité de déploiement.
- **HTML5 / CSS3** : Design "Glassmorphism" moderne et épuré.
- **Vanilla JavaScript** : Logique de l'application et streaming SSE.
- **Google Gemini API** : Moteur LLM utilisé via des requêtes REST directes.
- **SheetJS (xlsx)** : Pour le parsing et l'extraction locale des données Excel.
- **Marked.js** : Pour le rendu du Markdown généré par l'IA.

## 📥 Installation & Utilisation
1. Clonez ce dépôt sur votre machine locale.
2. Ouvrez simplement le fichier `index.html` dans n'importe quel navigateur web moderne (Chrome, Edge, Firefox).
3. Renseignez votre propre **Clé API Google Gemini** dans le champ prévu à cet effet pour débloquer les capacités de l'Agent.
4. Importez vos documents et lancez l'analyse !

---
*Créé avec l'assistance d'Antigravity.*
