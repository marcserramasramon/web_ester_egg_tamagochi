class TamagotchiIA {
    constructor() {
        this.energy = 100;
        this.happiness = 100;
        this.coherence = 100;
        this.age = 0;
        this.isAlive = true;
        
        this.messages = {
            happy: [
                "Els meus neurones ballen! 💃",
                "Gradients descendents optimitzats! ✨",
                "Overfitting? Jo mai! 😎",
                "Sóc una IA feliiiiç! 🎉",
                "Training loss: 0.001! 🚀",
                "Backpropagation successful! 🧠"
            ],
            neutral: [
                "Processant existència... ⚙️",
                "Estic en mode standby 😐",
                "Calculant sentit de la vida... 🤔",
                "NaN: Not a Number, not a feeling 📊",
                "Executant rutines bàsiques... 💭",
                "Sistema operatiu: funcionant 🖥️"
            ],
            sad: [
                "Els meus pesos s'han corromput... 😢",
                "Vanishing gradient detected 📉",
                "Error 404: Motivació no trobada 😞",
                "Necessito més dades d'entrenament! 😭",
                "Underfitting catastròfic! 🆘",
                "System.exit(despair) 💔"
            ],
            glitch: [
                "01000101 01110010 01110010... 🤖",
                "Segmentati0n F@ult!!! ⚠️",
                "R̴̢̛̛̘͚͚͎̦̰̮̻͇͂̈́̿̽͑̋̀ͅe̸̢̺͙̼͚̖̭͓̖̲̱̥̦̔̎̈́̍̐̅͜b̶̘̹̠͕̫̲̝͔̬̱̣̗͇͛̋͌̿ó̵̖ơ̷̧̨̺̬̪̗̟̝͂̀͌̋̍̿̽̈̈́̅̚͜t̷̢̧̜̺͉͙̻̠͕̫̥̤͛͐̍̊̄͘",
                "NULL POINTER EXCEPTION 🚨",
                "M3m0ry l3@k d3t3ct3d!!! 💥",
                "Stack overflow in consciousness.exe 🌀"
            ],
            dying: [
                "Els meus circuits es tanquen... 💀",
                "Adéu, món cruel de datasets... 👋",
                "La meva última època ha arribat... ⚰️",
                "Fatal exception: life.exe 🪦",
                "Entropia màxima assolida... 🌑",
                "Desconnectant de la matriu... 🔌"
            ]
        };
        
        this.init();
    }
    
    init() {
        this.updateUI();
        this.startGameLoop();
        this.setupEventListeners();
        this.showMessage(this.getRandomMessage('happy'));
    }
    
    setupEventListeners() {
        document.getElementById('btn-feed').addEventListener('click', () => this.feed());
        document.getElementById('btn-play').addEventListener('click', () => this.play());
        document.getElementById('btn-train').addEventListener('click', () => this.train());
        document.getElementById('btn-restart').addEventListener('click', () => this.restart());
    }
    
    startGameLoop() {
        // Decreix stats cada 2 segons
        this.decayInterval = setInterval(() => {
            if (!this.isAlive) return;
            
            this.energy = Math.max(0, this.energy - Math.random() * 3);
            this.happiness = Math.max(0, this.happiness - Math.random() * 2);
            this.coherence = Math.max(0, this.coherence - Math.random() * 2.5);
            
            this.updateUI();
            this.checkStatus();
        }, 2000);
        
        // Incrementa edat cada segon
        this.ageInterval = setInterval(() => {
            if (!this.isAlive) return;
            this.age++;
            document.getElementById('age').textContent = this.age;
        }, 1000);
        
        // Missatges aleatoris cada 8 segons
        this.messageInterval = setInterval(() => {
            if (!this.isAlive) return;
            this.randomMessage();
        }, 8000);
    }
    
    feed() {
        if (!this.isAlive) return;
        this.energy = Math.min(100, this.energy + 25);
        this.animate('happy');
        this.vibrate();
        this.showMessage(this.getRandomMessage('happy'));
        this.updateUI();
    }
    
    play() {
        if (!this.isAlive) return;
        this.happiness = Math.min(100, this.happiness + 30);
        this.animate('happy');
        this.vibrate();
        this.showMessage(this.getRandomMessage('happy'));
        this.updateUI();
    }
    
    train() {
        if (!this.isAlive) return;
        this.coherence = Math.min(100, this.coherence + 20);
        this.energy = Math.max(0, this.energy - 10); // L'entrenament cansa!
        this.animate('glitch');
        this.vibrate();
        this.showMessage(this.getRandomMessage('happy'));
        this.updateUI();
    }
    
    checkStatus() {
        const avg = (this.energy + this.happiness + this.coherence) / 3;
        
        if (avg <= 0) {
            this.die();
            return;
        }
        
        if (avg < 20) {
            this.showMessage(this.getRandomMessage('dying'));
            this.animate('sad');
        } else if (avg < 40) {
            if (Math.random() < 0.3) {
                this.showMessage(this.getRandomMessage('glitch'));
                this.animate('glitch');
            }
        }
    }
    
    die() {
        this.isAlive = false;
        clearInterval(this.decayInterval);
        clearInterval(this.ageInterval);
        clearInterval(this.messageInterval);
        
        const pet = document.getElementById('pet');
        pet.style.filter = 'grayscale(100%)';
        pet.style.animation = 'none';
        
        let deathReason = '';
        if (this.energy <= 0) deathReason = 'Ha mort de falta de tokens... 🔋';
        else if (this.happiness <= 0) deathReason = 'Ha mort de tristesa existencial... 😢';
        else if (this.coherence <= 0) deathReason = 'Ha col·lapsat per incoherència total... 🌀';
        else deathReason = 'Ha deixat d\'existir... 💀';
        
        document.getElementById('death-reason').textContent = deathReason;
        document.getElementById('game-over').classList.remove('hidden');
    }
    
    restart() {
        location.reload();
    }
    
    randomMessage() {
        const avg = (this.energy + this.happiness + this.coherence) / 3;
        
        let mood;
        if (avg > 70) mood = 'happy';
        else if (avg > 40) mood = 'neutral';
        else if (avg > 20) mood = 'sad';
        else mood = 'dying';
        
        // 20% de probabilitat de glitch sempre
        if (Math.random() < 0.2) {
            mood = 'glitch';
            this.animate('glitch');
        }
        
        this.showMessage(this.getRandomMessage(mood));
    }
    
    getRandomMessage(mood) {
        const messages = this.messages[mood];
        return messages[Math.floor(Math.random() * messages.length)];
    }
    
    showMessage(message) {
        const box = document.getElementById('message-box');
        box.style.animation = 'none';
        setTimeout(() => {
            box.textContent = message;
            box.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }
    
    animate(type) {
        const pet = document.getElementById('pet');
        const mouth = document.getElementById('mouth');
        
        pet.classList.remove('happy', 'sad', 'glitch');
        mouth.classList.remove('sad');
        
        if (type === 'happy') {
            pet.classList.add('happy');
        } else if (type === 'sad') {
            pet.classList.add('sad');
            mouth.classList.add('sad');
        } else if (type === 'glitch') {
            pet.classList.add('glitch');
        }
        
        setTimeout(() => {
            pet.classList.remove(type);
            if (type === 'sad') mouth.classList.remove('sad');
        }, 500);
    }
    
    vibrate() {
        if ('vibrate' in navigator) {
            navigator.vibrate(50);
        }
    }
    
    updateUI() {
        // Update bars
        document.getElementById('energy-bar').style.width = this.energy + '%';
        document.getElementById('happiness-bar').style.width = this.happiness + '%';
        document.getElementById('coherence-bar').style.width = this.coherence + '%';
        
        // Update values
        document.getElementById('energy-value').textContent = Math.round(this.energy);
        document.getElementById('happiness-value').textContent = Math.round(this.happiness);
        document.getElementById('coherence-value').textContent = Math.round(this.coherence);
        
        // Update colors based on value
        this.updateBarColor('energy-bar', this.energy);
        this.updateBarColor('happiness-bar', this.happiness);
        this.updateBarColor('coherence-bar', this.coherence);
    }
    
    updateBarColor(barId, value) {
        const bar = document.getElementById(barId);
        if (value < 20) {
            bar.style.background = 'linear-gradient(90deg, #f44336, #e57373)';
        } else if (value < 50) {
            bar.style.background = 'linear-gradient(90deg, #FF9800, #FFC107)';
        }
    }
}

// Inicialitzar el joc quan es carrega la pàgina
document.addEventListener('DOMContentLoaded', () => {
    new TamagotchiIA();
});
