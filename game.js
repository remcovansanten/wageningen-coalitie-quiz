/**
 * Flashcard Game Logic
 * Coalitieakkoord "Samen aan de Slag" 2022-2026
 * Gemeente Wageningen
 */

class FlashcardGame {
    constructor() {
        this.currentLevel = 1;
        this.currentTheme = 'all';
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.questionsPerRound = 10;
        this.currentQuestions = [];
        this.themeScores = {};
        this.answeredQuestions = new Set();

        this.initEventListeners();
    }

    initEventListeners() {
        // Difficulty cards
        document.querySelectorAll('.difficulty-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.currentLevel = parseInt(e.currentTarget.dataset.level);
                this.currentTheme = 'all';
                this.startGame();
            });
        });

        // Theme buttons
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentTheme = e.currentTarget.dataset.theme;
                this.currentLevel = 0; // All levels for theme mode
                this.startGame();
            });
        });

        // Quit button
        document.getElementById('quit-btn').addEventListener('click', () => {
            this.showScreen('start-screen');
        });

        // Next button
        document.getElementById('next-btn').addEventListener('click', () => {
            this.hideFeedback();
            this.nextQuestion();
        });

        // Play again button
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.showScreen('start-screen');
        });

        // Harder button
        document.getElementById('harder-btn').addEventListener('click', () => {
            if (this.currentLevel < 3) {
                this.currentLevel++;
            }
            this.startGame();
        });

        // Share button
        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareScore();
        });
    }

    startGame() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.themeScores = {};
        this.currentQuestions = this.selectQuestions();

        if (this.currentQuestions.length === 0) {
            alert('Geen vragen beschikbaar voor deze selectie. Probeer een andere combinatie.');
            return;
        }

        this.updateScore();
        this.updateProgress();
        this.showScreen('quiz-screen');
        this.showQuestion();
    }

    selectQuestions() {
        let filteredQuestions = [...questions];

        // Filter by level if specified
        if (this.currentLevel > 0) {
            filteredQuestions = filteredQuestions.filter(q => q.level === this.currentLevel);
        }

        // Filter by theme if specified
        if (this.currentTheme !== 'all') {
            filteredQuestions = filteredQuestions.filter(q => q.theme === this.currentTheme);
        }

        // Shuffle and select
        const shuffled = this.shuffleArray(filteredQuestions);
        return shuffled.slice(0, Math.min(this.questionsPerRound, shuffled.length));
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    showQuestion() {
        const question = this.currentQuestions[this.currentQuestionIndex];
        if (!question) {
            this.endGame();
            return;
        }

        // Update theme badge
        const themeBadge = document.getElementById('theme-badge');
        themeBadge.textContent = this.getThemeLabel(question.theme);
        themeBadge.style.background = this.getThemeColor(question.theme);

        // Update difficulty badge
        const difficultyBadge = document.getElementById('difficulty-badge');
        difficultyBadge.textContent = this.getLevelLabel(question.level);

        // Update question text
        document.getElementById('question-text').textContent = question.question;

        // Update original text tooltip
        const tooltipContainer = document.getElementById('original-tooltip');
        tooltipContainer.innerHTML = `
            <span class="tooltip-icon">ℹ️</span>
            <span class="tooltip-label">Bekijk originele tekst</span>
            <span class="tooltip-content">${question.originalText}</span>
        `;

        // Shuffle and display answers
        const shuffledAnswers = this.shuffleArray([...question.answers]);
        const answersContainer = document.getElementById('answers-container');
        answersContainer.innerHTML = '';

        const letters = ['A', 'B', 'C', 'D'];
        shuffledAnswers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.innerHTML = `
                <span class="answer-letter">${letters[index]}</span>
                <span class="answer-text">${answer.text}</span>
            `;
            btn.addEventListener('click', () => this.checkAnswer(answer, btn, shuffledAnswers));
            answersContainer.appendChild(btn);
        });

        this.updateProgress();
    }

    checkAnswer(selectedAnswer, selectedBtn, allAnswers) {
        const question = this.currentQuestions[this.currentQuestionIndex];
        const isCorrect = selectedAnswer.correct;

        // Disable all buttons
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        });

        // Show correct/incorrect styling
        const buttons = document.querySelectorAll('.answer-btn');
        buttons.forEach((btn, index) => {
            if (allAnswers[index].correct) {
                btn.classList.add('correct');
            }
        });

        if (!isCorrect) {
            selectedBtn.classList.add('incorrect');
        }

        // Update score
        if (isCorrect) {
            this.score++;
            this.updateScore();

            // Track theme scores
            if (!this.themeScores[question.theme]) {
                this.themeScores[question.theme] = { correct: 0, total: 0 };
            }
            this.themeScores[question.theme].correct++;
        }

        if (!this.themeScores[question.theme]) {
            this.themeScores[question.theme] = { correct: 0, total: 0 };
        }
        this.themeScores[question.theme].total++;

        // Show feedback
        this.showFeedback(isCorrect, question.explanation);
    }

    showFeedback(isCorrect, explanation) {
        const overlay = document.getElementById('feedback-overlay');
        const icon = document.getElementById('feedback-icon');
        const text = document.getElementById('feedback-text');
        const explanationEl = document.getElementById('feedback-explanation');
        const nextBtn = document.getElementById('next-btn');

        icon.className = 'feedback-icon ' + (isCorrect ? 'correct' : 'incorrect');
        icon.textContent = isCorrect ? '✓' : '✗';

        text.className = 'feedback-text ' + (isCorrect ? 'correct' : 'incorrect');
        text.textContent = isCorrect ? this.getRandomCorrectMessage() : this.getRandomIncorrectMessage();

        explanationEl.textContent = explanation;

        const isLastQuestion = this.currentQuestionIndex >= this.currentQuestions.length - 1;
        nextBtn.textContent = isLastQuestion ? 'Bekijk resultaten' : 'Volgende vraag';

        overlay.classList.add('active');
    }

    hideFeedback() {
        document.getElementById('feedback-overlay').classList.remove('active');
    }

    getRandomCorrectMessage() {
        const messages = [
            'Goed zo! 🎉',
            'Correct! 👏',
            'Uitstekend! ⭐',
            'Helemaal goed!',
            'Top! Je kent het akkoord!',
            'Prima! 💪',
            'Geweldig!',
            'Je bent goed bezig!'
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }

    getRandomIncorrectMessage() {
        const messages = [
            'Helaas, dat is niet juist',
            'Niet goed, maar je leert ervan!',
            'Dat was een lastige!',
            'Bijna! Probeer het nog eens',
            'Oeps, dat was niet het goede antwoord',
            'Jammer, de volgende keer beter!'
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex >= this.currentQuestions.length) {
            this.endGame();
        } else {
            this.showQuestion();
        }
    }

    updateProgress() {
        const current = this.currentQuestionIndex + 1;
        const total = this.currentQuestions.length;
        const percentage = (current / total) * 100;

        document.getElementById('progress-fill').style.width = `${percentage}%`;
        document.getElementById('progress-text').textContent = `${current}/${total}`;
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }

    endGame() {
        // Update final score
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('total-questions').textContent = this.currentQuestions.length;

        // Generate result message
        const percentage = (this.score / this.currentQuestions.length) * 100;
        let message = '';
        if (percentage >= 90) {
            message = 'Uitstekend! Je bent een echte expert! 🏆';
        } else if (percentage >= 70) {
            message = 'Goed gedaan! Je kent het akkoord goed! 🌟';
        } else if (percentage >= 50) {
            message = 'Prima basis! Blijf oefenen! 💪';
        } else {
            message = 'Er valt nog wat te leren. Probeer het nog eens! 📚';
        }
        document.getElementById('results-message').textContent = message;

        // Generate theme breakdown
        const breakdown = document.getElementById('results-breakdown');
        breakdown.innerHTML = '<h3>Score per thema</h3>';

        Object.entries(this.themeScores).forEach(([theme, scores]) => {
            const themePercentage = (scores.correct / scores.total) * 100;
            breakdown.innerHTML += `
                <div class="breakdown-item">
                    <span class="breakdown-theme">${this.getThemeLabel(theme)}</span>
                    <div class="breakdown-score">
                        <div class="breakdown-bar">
                            <div class="breakdown-fill" style="width: ${themePercentage}%"></div>
                        </div>
                        <span>${scores.correct}/${scores.total}</span>
                    </div>
                </div>
            `;
        });

        // Update harder button visibility
        const harderBtn = document.getElementById('harder-btn');
        if (this.currentLevel >= 3) {
            harderBtn.style.display = 'none';
        } else {
            harderBtn.style.display = 'block';
            harderBtn.textContent = `Probeer niveau ${this.currentLevel + 1}`;
        }

        this.showScreen('results-screen');
    }

    shareScore() {
        const percentage = Math.round((this.score / this.currentQuestions.length) * 100);
        const levelName = this.getLevelLabel(this.currentLevel);
        const text = `Ik scoorde ${this.score}/${this.currentQuestions.length} (${percentage}%) op de Wageningen Coalitieakkoord Quiz (${levelName})! 🏛️ Speel mee: `;

        if (navigator.share) {
            navigator.share({
                title: 'Coalitieakkoord Quiz Wageningen',
                text: text,
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(text + window.location.href).then(() => {
                alert('Link gekopieerd naar klembord!');
            }).catch(() => {
                alert('Deel deze link: ' + window.location.href);
            });
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    getThemeLabel(theme) {
        const labels = {
            diversiteit: 'Diversiteit & Inclusie',
            armoede: 'Armoede & Kansen',
            wonen: 'Wonen & Bouwen',
            economie: 'Economie',
            cultuur: 'Cultuur & Sport',
            klimaat: 'Klimaat & Energie',
            mobiliteit: 'Mobiliteit',
            binnenstad: 'Binnenstad',
            democratie: 'Democratie & Financiën'
        };
        return labels[theme] || theme;
    }

    getThemeColor(theme) {
        const colors = {
            diversiteit: '#9C27B0',
            armoede: '#E91E63',
            wonen: '#FF9800',
            economie: '#4CAF50',
            cultuur: '#2196F3',
            klimaat: '#00BCD4',
            mobiliteit: '#795548',
            binnenstad: '#607D8B',
            democratie: '#F44336'
        };
        return colors[theme] || '#006B3F';
    }

    getLevelLabel(level) {
        const labels = {
            0: 'Alle niveaus',
            1: 'Niveau 1 - Starter',
            2: 'Niveau 2 - Gevorderd',
            3: 'Niveau 3 - Expert'
        };
        return labels[level] || `Niveau ${level}`;
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new FlashcardGame();
});
