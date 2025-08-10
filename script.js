 
        // App data
        const app = {
            currentUser: null,
            questions: [],
            currentQuestion: 0,
            answers: Array(30).fill(null),
            timeLeft: 30 * 60, // 30 minutes in seconds
            timer: null
        };

        // DOM elements
        const elements = {
            // Auth screen
            authScreen: document.getElementById('auth-screen'),
            loginForm: document.getElementById('login-form'),
            registerForm: document.getElementById('register-form'),
            loginError: document.getElementById('login-error'),
            registerError: document.getElementById('register-error'),
            
            // Quiz screen
            quizScreen: document.getElementById('quiz-screen'),
            questionNumber: document.getElementById('question-number'),
            questionText: document.getElementById('question-text'),
            options: document.getElementById('options'),
            prevBtn: document.getElementById('prev-btn'),
            nextBtn: document.getElementById('next-btn'),
            submitBtn: document.getElementById('submit-btn'),
            timeDisplay: document.getElementById('time'),
            
            // Results screen
            resultsScreen: document.getElementById('results-screen'),
            score: document.getElementById('score'),
            correct: document.getElementById('correct'),
            percentage: document.getElementById('percentage'),
            
            // History screen
            historyScreen: document.getElementById('history-screen'),
            historyList: document.getElementById('history-list')
        };

        // Event listeners
        document.getElementById('login-btn').addEventListener('click', login);
        document.getElementById('register-btn').addEventListener('click', register);
        document.getElementById('show-register').addEventListener('click', () => toggleForms('register'));
        document.getElementById('show-login').addEventListener('click', () => toggleForms('login'));
        elements.prevBtn.addEventListener('click', prevQuestion);
        elements.nextBtn.addEventListener('click', nextQuestion);
        elements.submitBtn.addEventListener('click', submitQuiz);
        document.getElementById('view-history-btn').addEventListener('click', showHistory);
        document.getElementById('retake-btn').addEventListener('click', startQuiz);
        document.getElementById('back-btn').addEventListener('click', showResults);

        // Initialize the app
        init();

        function init() {
            // Check if user is logged in
            const user = localStorage.getItem('currentUser');
            if (user) {
                app.currentUser = JSON.parse(user);
                loadQuestions();
                showScreen('quiz');
                startTimer();
            } else {
                showScreen('auth');
            }
        }

        function toggleForms(form) {
            if (form === 'register') {
                elements.loginForm.classList.add('hidden');
                elements.registerForm.classList.remove('hidden');
                elements.registerError.classList.add('hidden');
            } else {
                elements.registerForm.classList.add('hidden');
                elements.loginForm.classList.remove('hidden');
                elements.loginError.classList.add('hidden');
            }
        }

        function login() {
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                app.currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                loadQuestions();
                showScreen('quiz');
                startTimer();
            } else {
                elements.loginError.textContent = 'Invalid email or password';
                elements.loginError.classList.remove('hidden');
            }
        }

        function register() {
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            // Validation
            if (password !== confirmPassword) {
                elements.registerError.textContent = 'Passwords do not match';
                elements.registerError.classList.remove('hidden');
                return;
            }
            
            if (password.length < 6) {
                elements.registerError.textContent = 'Password must be at least 6 characters';
                elements.registerError.classList.remove('hidden');
                return;
            }
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.some(u => u.email === email)) {
                elements.registerError.textContent = 'Email already registered';
                elements.registerError.classList.remove('hidden');
                return;
            }
            
            // Create new user
            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Switch to login form
            toggleForms('login');
            document.getElementById('login-email').value = email;
            document.getElementById('login-password').value = password;
        }

        function showScreen(screen) {
            // Hide all screens
            elements.authScreen.classList.add('hidden');
            elements.quizScreen.classList.add('hidden');
            elements.resultsScreen.classList.add('hidden');
            elements.historyScreen.classList.add('hidden');
            
            // Show the requested screen
            switch (screen) {
                case 'auth':
                    elements.authScreen.classList.remove('hidden');
                    break;
                case 'quiz':
                    elements.quizScreen.classList.remove('hidden');
                    displayQuestion();
                    break;
                case 'results':
                    elements.resultsScreen.classList.remove('hidden');
                    break;
                case 'history':
                    elements.historyScreen.classList.remove('hidden');
                    displayHistory();
                    break;
            }
        }

        function loadQuestions() {
            // Sample questions (in a real app, you might fetch these from an API)
            app.questions = [
                
                // Add more questions here...
                { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tabular Markup Language", "None of these"], answer: 0 },
        { question: "Which tag is used to create a hyperlink in HTML?", options: ["<a>", "<link>", "<hl>", "<hyper>"], answer: 0 },
        { question: "Which tag is used to insert an image in HTML?", options: ["<img>", "<image>", "<pic>", "<picture>"], answer: 0 },
        { question: "Which tag is used for the largest heading in HTML?", options: ["<h6>", "<h1>", "<head>", "<heading>"], answer: 1 },
        { question: "Which tag creates a line break in HTML?", options: ["<br>", "<lb>", "<break>", "<newline>"], answer: 0 },
        { question: "Which attribute is used to provide a unique name to an HTML element?", options: ["class", "id", "name", "type"], answer: 1 },
        { question: "Which tag is used to create an unordered list in HTML?", options: ["<ol>", "<ul>", "<list>", "<li>"], answer: 1 },
        { question: "Which tag is used to define a table row in HTML?", options: ["<row>", "<tr>", "<td>", "<table-row>"], answer: 1 },
        { question: "Which HTML5 tag is used for playing video files?", options: ["<media>", "<video>", "<movie>", "<play>"], answer: 1 },
        { question: "Which HTML5 tag is used for playing audio files?", options: ["<sound>", "<audio>", "<music>", "<mp3>"], answer: 1 },
        
       
        { question: "Which input type creates a checkbox in HTML?", options: ["<input type='check'>", "<input type='checkbox'>", "<input type='radio'>", "<input type='select'>"], answer: 1 },
        { question: "Which tag is used to create a dropdown list in HTML?", options: ["<list>", "<dropdown>", "<select>", "<input type='dropdown'>"], answer: 2 },
        { question: "Which attribute specifies that an input field must be filled out?", options: ["required", "mustfill", "validate", "mandatory"], answer: 0 },
        { question: "Which input type is used for email validation in HTML5?", options: ["<input type='text'>", "<input type='email'>", "<input type='mail'>", "<input type='validate'>"], answer: 1 },
        { question: "Which tag is used to create a form in HTML?", options: ["<form>", "<input>", "<fieldset>", "<div>"], answer: 0 },
        { question: "Which input type creates a radio button?", options: ["<input type='radio'>", "<input type='checkbox'>", "<input type='select'>", "<input type='button'>"], answer: 0 },
        { question: "Which tag is used to create a text area in HTML?", options: ["<input type='text'>", "<text>", "<textarea>", "<textfield>"], answer: 2 },
        { question: "Which attribute specifies the maximum number of characters allowed in an input field?", options: ["max", "limit", "maxlength", "maximum"], answer: 2 },
        { question: "Which input type creates a submit button?", options: ["<input type='submit'>", "<input type='button'>", "<submit>", "<button type='submit'>"], answer: 0 },
        { question: "Which tag is used to group related elements in a form?", options: ["<div>", "<group>", "<fieldset>", "<section>"], answer: 2 },
        
        // HTML5 and Semantic Elements (21-30)
        { question: "Which HTML5 tag is used for navigation links?", options: ["<nav>", "<links>", "<navigation>", "<menu>"], answer: 0 },
        { question: "Which HTML5 tag represents independent, self-contained content?", options: ["<content>", "<section>", "<article>", "<independent>"], answer: 2 },
        { question: "Which HTML5 tag is used for footer content?", options: ["<bottom>", "<footer>", "<end>", "<foot>"], answer: 1 },
        { question: "Which HTML5 tag is used for side content?", options: ["<side>", "<aside>", "<sidebar>", "<extra>"], answer: 1 },
        { question: "Which HTML5 tag is used to define a header for a document or section?", options: ["<head>", "<header>", "<heading>", "<top>"], answer: 1 },
        { question: "Which HTML5 tag is used to define important text?", options: ["<important>", "<strong>", "<bold>", "<b>"], answer: 1 },
        { question: "Which HTML5 tag is used to define emphasized text?", options: ["<emphasis>", "<em>", "<italic>", "<i>"], answer: 1 },
        { question: "Which HTML5 tag is used to mark text as deleted?", options: ["<delete>", "<del>", "<remove>", "<strike>"], answer: 1 },
        { question: "Which HTML5 tag is used for progress bars?", options: ["<progress>", "<meter>", "<bar>", "<loading>"], answer: 0 },
        { question: "Which HTML5 tag is used for drawing graphics via scripting?", options: ["<graphic>", "<draw>", "<canvas>", "<svg>"], answer: 2 }
            ];
            
            // Fill with sample questions if needed
            while (app.questions.length < 30) {
                app.questions.push({
                    question: `Sample question ${app.questions.length + 1}`,
                    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
                    answer: Math.floor(Math.random() * 4)
                });
            }
            
            app.timeLeft = 30 * 60;
        }

        function displayQuestion() {
            const question = app.questions[app.currentQuestion];
            
            // Update question number
            elements.questionNumber.textContent = `Question ${app.currentQuestion + 1} of 30`;
            
            // Update question text
            elements.questionText.textContent = question.question;
            
            // Clear previous options
            elements.options.innerHTML = '';
            
            // Add new options
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                if (app.answers[app.currentQuestion] === index) {
                    optionElement.classList.add('selected');
                }
                optionElement.textContent = option;
                optionElement.addEventListener('click', () => selectAnswer(index));
                elements.options.appendChild(optionElement);
            });
            
            // Update navigation buttons
            elements.prevBtn.disabled = app.currentQuestion === 0;
            
            if (app.currentQuestion === app.questions.length - 1) {
                elements.nextBtn.classList.add('hidden');
                elements.submitBtn.classList.remove('hidden');
            } else {
                elements.nextBtn.classList.remove('hidden');
                elements.submitBtn.classList.add('hidden');
            }
        }

        function selectAnswer(index) {
            // Save answer
            app.answers[app.currentQuestion] = index;
            
            // Update UI
            const options = elements.options.querySelectorAll('.option');
            options.forEach(opt => opt.classList.remove('selected'));
            options[index].classList.add('selected');
        }

        function prevQuestion() {
            if (app.currentQuestion > 0) {
                app.currentQuestion--;
                displayQuestion();
            }
        }

        function nextQuestion() {
            if (app.currentQuestion < app.questions.length - 1) {
                app.currentQuestion++;
                displayQuestion();
            }
        }

        function startTimer() {
            // Clear existing timer
            if (app.timer) clearInterval(app.timer);
            
            // Update timer display immediately
            updateTimer();
            
            // Start new timer
            app.timer = setInterval(() => {
                app.timeLeft--;
                updateTimer();
                
                if (app.timeLeft <= 0) {
                    clearInterval(app.timer);
                    submitQuiz();
                }
            }, 1000);
        }

        function updateTimer() {
            const minutes = Math.floor(app.timeLeft / 60);
            const seconds = app.timeLeft % 60;
            elements.timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }

        function submitQuiz() {
            // Stop timer
            clearInterval(app.timer);
            
            // Calculate score
            let correct = 0;
            app.questions.forEach((q, i) => {
                if (app.answers[i] === q.answer) correct++;
            });
            
            const percentage = Math.round((correct / app.questions.length) * 100);
            
            // Save result
            const result = {
                date: new Date().toLocaleString(),
                score: `${correct}/${app.questions.length}`,
                percentage: percentage
            };
            
            // Save to history
            const history = JSON.parse(localStorage.getItem(`quizHistory_${app.currentUser.email}`)) || [];
            history.push(result);
            localStorage.setItem(`quizHistory_${app.currentUser.email}`, JSON.stringify(history));
            
            // Display results
            elements.score.textContent = `${correct}/${app.questions.length}`;
            elements.correct.textContent = correct;
            elements.percentage.textContent = percentage;
            
            showScreen('results');
        }

        function displayHistory() {
            const history = JSON.parse(localStorage.getItem(`quizHistory_${app.currentUser.email}`)) || [];
            
            if (history.length === 0) {
                elements.historyList.innerHTML = '<p>No quiz attempts yet.</p>';
                return;
            }
            
            elements.historyList.innerHTML = '';
            
            history.reverse().forEach(result => {
                const item = document.createElement('div');
                item.classList.add('history-item');
                item.innerHTML = `
                    <p><strong>Date:</strong> ${result.date}</p>
                    <p><strong>Score:</strong> ${result.score}</p>
                    <p><strong>Percentage:</strong> ${result.percentage}%</p>
                    <hr>
                `;
                elements.historyList.appendChild(item);
            });
        }

        function showHistory() {
            showScreen('history');
        }

        function showResults() {
            showScreen('results');
        }

        function startQuiz() {
            // Reset quiz data
            app.currentQuestion = 0;
            app.answers = Array(30).fill(null);
            app.timeLeft = 30 * 60;
            
            // Start quiz
            showScreen('quiz');
            startTimer();
            displayQuestion();
        }
   