document.addEventListener('DOMContentLoaded', () => {
    // --- Questions Data (Chapter 9: Chemical Equilibrium) ---
    const questions_data = [
        // Reversible Reactions & Dynamic Equilibrium (1-15)
        { question: "A reaction that can proceed in both forward and reverse directions is called a:", urdu_question: "ایک تعامل جو آگے اور پیچھے دونوں سمتوں میں بڑھ سکتا ہے، کیا کہلاتا ہے؟", options: ["Complete reaction", "Irreversible reaction", "Reversible reaction", "Spontaneous reaction"], answer: "Reversible reaction" },
        { question: "How are reversible reactions represented in a chemical equation?", urdu_question: "کیمیائی مساوات میں دو طرفہ تعاملات کو کیسے ظاہر کیا جاتا ہے؟", options: ["A single arrow (→)", "A double arrow (⇌)", "An equal sign (=)", "A plus sign (+)"], answer: "A double arrow (⇌)" },
        { question: "At equilibrium, the rate of the forward reaction is _______ the rate of the reverse reaction.", urdu_question: "توازن پر، فارورڈ ری ایکشن کی شرح ریورس ری ایکشن کی شرح کے _______ ہوتی ہے۔", options: ["greater than", "less than", "equal to", "unrelated to"], answer: "equal to" },
        { question: "Dynamic equilibrium means that:", urdu_question: "متحرک توازن کا مطلب ہے کہ:", options: ["The reaction has stopped", "The concentrations of reactants and products are equal", "The reaction is still continuing in both directions at the same rate", "All reactants have been converted to products"], answer: "The reaction is still continuing in both directions at the same rate" },
        { question: "Which of the following is a characteristic of an irreversible reaction?", urdu_question: "مندرجہ ذیل میں سے کون سی ناقابل واپسی تعامل کی خصوصیت ہے؟", options: ["It proceeds in both directions", "It never goes to completion", "Products do not recombine to form reactants", "It is represented by a double arrow"], answer: "Products do not recombine to form reactants" },
        { question: "For the reaction H₂(g) + I₂(g) ⇌ 2HI(g), what is the forward reaction?", urdu_question: "تعامل H₂(g) + I₂(g) ⇌ 2HI(g) کے لیے، فارورڈ ری ایکشن کیا ہے؟", options: ["Decomposition of HI", "Formation of HI", "Reaction of H₂ with HI", "Reaction of I₂ with HI"], answer: "Formation of HI" },
        { question: "At the start of a reversible reaction, the rate of the forward reaction is typically:", urdu_question: "ایک دو طرفہ تعامل کے آغاز میں، فارورڈ ری ایکشن کی شرح عام طور پر ہوتی ہے:", options: ["Zero", "Very slow", "Maximum", "Equal to the reverse rate"], answer: "Maximum" },
        { question: "Which state of equilibrium occurs in physical phenomena, like a building remaining standing?", urdu_question: "طبیعی مظاہر میں توازن کی کون سی حالت ہوتی ہے، جیسے کہ ایک عمارت کا کھڑا رہنا؟", options: ["Dynamic equilibrium", "Chemical equilibrium", "Static equilibrium", "Unstable equilibrium"], answer: "Static equilibrium" },
        { question: "At equilibrium, the macroscopic properties of the system (like color, concentration, pressure):", urdu_question: "توازن پر، نظام کی میکرو خصوصیات (جیسے رنگ، ارتکاز، دباؤ):", options: ["Constantly change", "Become zero", "Remain constant", "Increase continuously"], answer: "Remain constant" },
        { question: "An equilibrium can only be achieved in a(n):", urdu_question: "توازن صرف ایک _______ میں حاصل کیا جا سکتا ہے۔", options: ["Open system", "Closed system", "Isolated system", "Any system"], answer: "Closed system" },
        { question: "In the beginning of a reversible reaction, the rate of reverse reaction is:", urdu_question: "ایک دو طرفہ تعامل کے آغاز میں، ریورس ری ایکشن کی شرح ہوتی ہے:", options: ["Very fast", "Maximum", "Equal to forward rate", "Negligible"], answer: "Negligible" },
        { question: "The decomposition of CaCO₃ into CaO and CO₂ in a closed flask is an example of:", urdu_question: "ایک بند فلاسک میں CaCO₃ کا CaO اور CO₂ میں ٹوٹنا کس کی مثال ہے؟", options: ["Irreversible reaction", "Complete reaction", "Reversible reaction", "Static equilibrium"], answer: "Reversible reaction" },
        { question: "What happens to the concentrations of reactants and products at chemical equilibrium?", urdu_question: "کیمیائی توازن پر ری ایکٹنٹس اور پروڈکٹس کے ارتکاز کا کیا ہوتا ہے؟", options: ["Reactants become zero", "Products become zero", "They become equal", "They become constant"], answer: "They become constant" },
        { question: "The state where the reaction does not stop but the rates of forward and reverse reactions become equal is:", urdu_question: "وہ حالت جہاں تعامل رکتا نہیں ہے لیکن فارورڈ اور ریورس تعاملات کی شرح برابر ہوجاتی ہے:", options: ["Static Equilibrium", "Completion", "Dynamic Equilibrium", "Initial State"], answer: "Dynamic Equilibrium" },
        { question: "An equilibrium state is attainable from:", urdu_question: "توازن کی حالت حاصل کی جا سکتی ہے:", options: ["Only the reactant side", "Only the product side", "Either side (reactants or products)", "Only in an open system"], answer: "Either side (reactants or products)" },

        // Law of Mass Action & Equilibrium Constant (16-35)
        { question: "The Law of Mass Action was proposed by:", urdu_question: "کمیت کے عمل کا قانون کس نے پیش کیا؟", options: ["Newton and Galileo", "Guldberg and Waage", "Lavoisier and Dalton", "Avogadro and Gay-Lussac"], answer: "Guldberg and Waage" },
        { question: "According to the Law of Mass Action, the rate of a reaction is directly proportional to the:", urdu_question: "کمیت کے عمل کے قانون کے مطابق، ایک تعامل کی شرح براہ راست متناسب ہوتی ہے:", options: ["Temperature of reactants", "Volume of reactants", "Active mass of reactants", "Pressure of reactants"], answer: "Active mass of reactants" },
        { question: "What does the term 'active mass' generally represent?", urdu_question: "'فعال کمیت' کی اصطلاح عام طور پر کیا ظاہر کرتی ہے؟", options: ["Total mass in grams", "Molar concentration (mol/dm³)", "Atomic mass", "Number of atoms"], answer: "Molar concentration (mol/dm³)" },
        { question: "How is the molar concentration of a substance 'A' represented?", urdu_question: "ایک مادہ 'A' کے مولر ارتکاز کو کیسے ظاہر کیا جاتا ہے؟", options: ["(A)", "{A}", "[A]", "<A>"], answer: "[A]" },
        { question: "For the reaction aA + bB ⇌ cC + dD, the expression for the equilibrium constant (Kc) is:", urdu_question: "تعامل aA + bB ⇌ cC + dD کے لیے، توازنی مستقل (Kc) کا اظہاریہ ہے:", options: ["[A]ª[B]ᵇ / [C]ᶜ[D]ᵈ", "[C]ᶜ[D]ᵈ / [A]ª[B]ᵇ", "[A][B] / [C][D]", "[C][D] / [A][B]"], answer: "[C]ᶜ[D]ᵈ / [A]ª[B]ᵇ" },
        { question: "The value of the equilibrium constant (Kc) depends on:", urdu_question: "توازنی مستقل (Kc) کی قدر کا انحصار ہوتا ہے:", options: ["Initial concentration of reactants", "Initial concentration of products", "Temperature", "Pressure"], answer: "Temperature" },
        { question: "A large value of Kc indicates that:", urdu_question: "Kc کی بڑی قدر اس بات کی نشاندہی کرتی ہے کہ:", options: ["The reaction has almost gone to completion", "The reaction has not proceeded much", "The rates of forward and reverse reactions are slow", "There are more reactants than products at equilibrium"], answer: "The reaction has almost gone to completion" },
        { question: "A small value of Kc indicates that at equilibrium:", urdu_question: "Kc کی چھوٹی قدر اس بات کی نشاندہی کرتی ہے کہ توازن پر:", options: ["Almost all reactants are converted to products", "The reaction goes to completion", "Almost all reactants are present and products are negligible", "The reaction is very fast"], answer: "Almost all reactants are present and products are negligible" },
        { question: "When Kc is neither very small nor very large, it indicates that:", urdu_question: "جب Kc نہ بہت چھوٹا ہو اور نہ بہت بڑا، تو یہ اس بات کی نشاندہی کرتا ہے کہ:", options: ["The reaction has stopped", "Only reactants are present", "Comparable amounts of reactants and products are present", "Only products are present"], answer: "Comparable amounts of reactants and products are present" },
        { question: "What are the units of Kc for the reaction H₂(g) + I₂(g) ⇌ 2HI(g)?", urdu_question: "تعامل H₂(g) + I₂(g) ⇌ 2HI(g) کے لیے Kc کی اکائیاں کیا ہیں؟", options: ["mol/dm³", "(mol/dm³)²", "dm³/mol", "No units"], answer: "No units" },
        { question: "What are the units of Kc for the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g)?", urdu_question: "تعامل N₂(g) + 3H₂(g) ⇌ 2NH₃(g) کے لیے Kc کی اکائیاں کیا ہیں؟", options: ["mol⁻² dm⁶", "mol² dm⁻⁶", "mol dm⁻³", "No units"], answer: "mol⁻² dm⁶" },
        { question: "The equilibrium constant expression is written with the concentrations of _______ in the numerator.", urdu_question: "توازنی مستقل کا اظہاریہ شمار کنندہ میں _______ کے ارتکاز کے ساتھ لکھا جاتا ہے۔", options: ["reactants", "products", "catalysts", "solvents"], answer: "products" },
        { question: "The symbol 'kf' represents the:", urdu_question: "علامت 'kf' ظاہر کرتی ہے:", options: ["Equilibrium constant", "Rate constant for the reverse reaction", "Rate constant for the forward reaction", "Overall reaction rate"], answer: "Rate constant for the forward reaction" },
        { question: "The reaction quotient (Qc) is calculated using:", urdu_question: "تعامل حاصل قسمت (Qc) کا حساب _______ کا استعمال کرتے ہوئے کیا جاتا ہے۔", options: ["Only equilibrium concentrations", "Only initial concentrations", "Concentrations at any point in time", "Only standard concentrations"], answer: "Concentrations at any point in time" },
        { question: "If Qc < Kc, the reaction will proceed in the:", urdu_question: "اگر Qc < Kc ہو، تو تعامل _______ میں آگے بڑھے گا۔", options: ["Reverse direction", "Forward direction", "It is at equilibrium", "It will stop"], answer: "Forward direction" },
        { question: "If Qc > Kc, the reaction will proceed in the:", urdu_question: "اگر Qc > Kc ہو، تو تعامل _______ میں آگے بڑھے گا۔", options: ["Reverse direction", "Forward direction", "It is at equilibrium", "It will stop"], answer: "Reverse direction" },
        { question: "When Qc = Kc, the system:", urdu_question: "جب Qc = Kc ہو، تو نظام:", options: ["Is at equilibrium", "Shifts to the right", "Shifts to the left", "Goes to completion"], answer: "Is at equilibrium" },
        { question: "For the reaction 2NO₂(g) ⇌ N₂O₄(g), what is the correct Kc expression?", urdu_question: "تعامل 2NO₂(g) ⇌ N₂O₄(g) کے لیے، درست Kc اظہاریہ کیا ہے؟", options: ["[NO₂]² / [N₂O₄]", "[N₂O₄] / [NO₂]", "[N₂O₄] / [NO₂]²", "[NO₂] / [N₂O₄]"], answer: "[N₂O₄] / [NO₂]²" },
        { question: "A large Kc value means the reaction favors the formation of:", urdu_question: "ایک بڑی Kc قدر کا مطلب ہے کہ تعامل _______ کی تشکیل کے حق میں ہے۔", options: ["Reactants", "Products", "A catalyst", "An intermediate"], answer: "Products" },
        { question: "If a reaction has a Kc of 3.0 x 10⁻⁹, it indicates that:", urdu_question: "اگر ایک تعامل کا Kc 3.0 x 10⁻⁹ ہے، تو یہ اس بات کی نشاندہی کرتا ہے کہ:", options: ["The reaction goes nearly to completion", "The reaction hardly proceeds in the forward direction", "Reactants and products are in equal amounts", "The reaction is very fast"], answer: "The reaction hardly proceeds in the forward direction" },

        // Applications & General Concepts (36-60)
        { question: "Which atmospheric gases are mentioned as being in a delicate equilibrium phenomenon essential for life?", urdu_question: "کون سی فضائی گیسوں کا ذکر کیا گیا ہے جو زندگی کے لیے ضروری نازک توازن کے مظہر میں ہیں؟", options: ["Nitrogen and Argon", "Oxygen and Carbon Dioxide", "Helium and Neon", "Ozone and Methane"], answer: "Oxygen and Carbon Dioxide" },
        { question: "The concentration of dissolved gases in lake water is governed by principles of:", urdu_question: "جھیل کے پانی میں حل شدہ گیسوں کا ارتکاز _______ کے اصولوں سے چلتا ہے۔", options: ["Gravity", "Thermodynamics", "Equilibrium", "Kinetics"], answer: "Equilibrium" },
        { question: "What is formed when products of a reaction can recombine to form reactants?", urdu_question: "جب ایک تعامل کی مصنوعات دوبارہ مل کر ری ایکٹنٹس بنا سکتی ہیں تو کیا بنتا ہے؟", options: ["An irreversible reaction", "A reversible reaction", "A precipitation reaction", "A combustion reaction"], answer: "A reversible reaction" },
        { question: "In the Haber process for ammonia synthesis, N₂(g) + 3H₂(g) ⇌ 2NH₃(g), a _______ Kc value would be desired for high yield.", urdu_question: "امونیا کی ترکیب کے لیے ہیبر کے عمل میں، N₂(g) + 3H₂(g) ⇌ 2NH₃(g)، زیادہ پیداوار کے لیے ایک _______ Kc قدر مطلوب ہوگی۔", options: ["Very small", "Large", "Negative", "Zero"], answer: "Large" },
        { question: "Why do reversible reactions never go to completion?", urdu_question: "دو طرفہ تعاملات کبھی بھی تکمیل تک کیوں نہیں پہنچتے؟", options: ["Because they are too slow", "Because products recombine to form reactants", "Because they need a catalyst", "Because they only occur in open systems"], answer: "Because products recombine to form reactants" },
        { question: "The term for when a reaction appears to have stopped but is actually proceeding in both directions at equal rates is:", urdu_question: "وہ اصطلاح جب ایک تعامل رکا ہوا نظر آتا ہے لیکن درحقیقت دونوں سمتوں میں برابر شرح سے آگے بڑھ رہا ہوتا ہے:", options: ["Reaction completion", "Static state", "Dynamic equilibrium", "Reaction initiation"], answer: "Dynamic equilibrium" },
        { question: "The forward reaction in H₂(g) + I₂(g) ⇌ 2HI(g) is the:", urdu_question: "H₂(g) + I₂(g) ⇌ 2HI(g) میں فارورڈ ری ایکشن ہے:", options: ["Combination of H₂ and I₂", "Decomposition of HI", "Reaction of H₂ with HI", "Reaction of I₂ with HI"], answer: "Combination of H₂ and I₂" },
        { question: "What happens to the rate of the forward reaction as the concentration of reactants decreases?", urdu_question: "ری ایکٹنٹس کے ارتکاز میں کمی کے ساتھ فارورڈ ری ایکشن کی شرح کا کیا ہوتا ہے؟", options: ["It increases", "It decreases", "It remains constant", "It becomes zero instantly"], answer: "It decreases" },
        { question: "Predicting the extent of a reaction means determining:", urdu_question: "ایک تعامل کی حد کی پیشن گوئی کا مطلب ہے تعین کرنا:", options: ["How fast the reaction is", "The temperature needed for the reaction", "How far the reaction proceeds before equilibrium", "The catalyst used"], answer: "How far the reaction proceeds before equilibrium" },
        { question: "The synthesis of SO₃ (2SO₂ + O₂ ⇌ 2SO₃) has a large Kc. This implies that at equilibrium:", urdu_question: "SO₃ کی ترکیب (2SO₂ + O₂ ⇌ 2SO₃) کا Kc بڑا ہے۔ اس کا مطلب ہے کہ توازن پر:", options: ["The concentration of SO₃ is high", "The concentration of SO₂ is high", "The reaction is slow", "The reaction is endothermic"], answer: "The concentration of SO₃ is high" },
        { question: "If an equilibrium can be disturbed by changing conditions, it must be a:", urdu_question: "اگر حالات کو تبدیل کرکے توازن کو متاثر کیا جاسکتا ہے، تو یہ ایک _______ ہونا چاہئے۔", options: ["Static equilibrium", "Dynamic equilibrium", "Irreversible reaction", "Complete reaction"], answer: "Dynamic equilibrium" },
        { question: "When a reaction reaches equilibrium, the amounts of reactants and products do not change because:", urdu_question: "جب کوئی تعامل توازن تک پہنچ جاتا ہے تو ری ایکٹنٹس اور پروڈکٹس کی مقداریں تبدیل نہیں ہوتیں کیونکہ:", options: ["The reaction stops completely", "The rates of the forward and reverse reactions are equal", "All the reactants have been used up", "The container is open"], answer: "The rates of the forward and reverse reactions are equal" },
        { question: "The coefficients in a balanced chemical equation become the _______ in the equilibrium constant expression.", urdu_question: "ایک متوازن کیمیائی مساوات میں عددی سر _______ توازنی مستقل کے اظہاریہ میں بن جاتے ہیں۔", options: ["Concentrations", "Exponents", "Products", "Denominators"], answer: "Exponents" },
        { question: "Which of these is NOT a characteristic of dynamic equilibrium?", urdu_question: "ان میں سے کون سی متحرک توازن کی خصوصیت نہیں ہے؟", options: ["Forward and reverse rates are equal", "It occurs in a closed system", "The reaction stops", "Concentrations are constant"], answer: "The reaction stops" },
        { question: "A reaction with Kc = 0.211 has:", urdu_question: "ایک تعامل جس کا Kc = 0.211 ہے، اس میں:", options: ["Mostly products", "Mostly reactants", "Comparable amounts of reactants and products", "No reaction"], answer: "Comparable amounts of reactants and products" },
        { question: "The relationship between the active masses of reactants and the rate of reaction is described by:", urdu_question: "ری ایکٹنٹس کی فعال کمیتوں اور تعامل کی شرح کے درمیان تعلق کو _______ سے بیان کیا جاتا ہے۔", options: ["The Law of Conservation of Mass", "The Law of Definite Proportions", "The Law of Mass Action", "Avogadro's Law"], answer: "The Law of Mass Action" },
        { question: "For a reaction to have no units for Kc, the number of moles of gaseous reactants must be _______ the number of moles of gaseous products.", urdu_question: "ایک تعامل کے لیے Kc کی کوئی اکائیاں نہ ہونے کے لیے، گیسی ری ایکٹنٹس کے مولوں کی تعداد گیسی پروڈکٹس کے مولوں کی تعداد کے _______ ہونی چاہیے۔", options: ["greater than", "less than", "equal to", "half of"], answer: "equal to" },
        { question: "What is the purpose of calculating the reaction quotient, Qc?", urdu_question: "تعامل حاصل قسمت، Qc، کا حساب لگانے کا مقصد کیا ہے؟", options: ["To find the reaction temperature", "To find the equilibrium constant", "To predict the direction of the reaction", "To calculate the activation energy"], answer: "To predict the direction of the reaction" },
        { question: "The equilibrium involving the dissolution of CO₂ in water to form carbonic acid is crucial for:", urdu_question: "پانی میں CO₂ کے حل ہو کر کاربونک ایسڈ بنانے کا توازن _______ کے لیے اہم ہے۔", options: ["Industrial manufacturing", "Aquatic life", "Rocket fuel", "Nuclear reactions"], answer: "Aquatic life" },
        { question: "The value kf/kr gives the:", urdu_question: "قدر kf/kr دیتی ہے:", options: ["Reaction quotient (Qc)", "Rate of reaction", "Equilibrium constant (Kc)", "Activation energy"], answer: "Equilibrium constant (Kc)" },
        { question: "In the reaction CaCO₃(s) ⇌ CaO(s) + CO₂(g), why is the reaction irreversible in an open flask?", urdu_question: "تعامل CaCO₃(s) ⇌ CaO(s) + CO₂(g) میں، کھلے فلاسک میں تعامل ناقابل واپسی کیوں ہے؟", options: ["CaO is unstable", "CO₂ gas escapes", "The reaction is too slow", "CaCO₃ is very stable"], answer: "CO₂ gas escapes" },
        { question: "What will happen if we add more H₂ to the equilibrium system H₂(g) + I₂(g) ⇌ 2HI(g)?", urdu_question: "اگر ہم توازنی نظام H₂(g) + I₂(g) ⇌ 2HI(g) میں مزید H₂ شامل کریں تو کیا ہوگا؟", options: ["Equilibrium shifts to the left", "Equilibrium shifts to the right", "No change", "Reaction stops"], answer: "Equilibrium shifts to the right" },
        { question: "The study of chemical equilibrium is important for:", urdu_question: "کیمیائی توازن کا مطالعہ _______ کے لیے اہم ہے۔", options: ["Only theoretical chemistry", "Maximizing the yield of industrial products", "Only physical phenomena", "Stopping all chemical reactions"], answer: "Maximizing the yield of industrial products" },
        { question: "In the term 'macroscopic properties', 'macro' means:", urdu_question: "'میکرو خصوصیات' کی اصطلاح میں، 'میکرو' کا مطلب ہے:", options: ["Small-scale", "Atomic level", "Large-scale and observable", "Invisible"], answer: "Large-scale and observable" },
        { question: "The process of nitrogen and oxygen reacting to form nitrogen monoxide is a:", urdu_question: "نائٹروجن اور آکسیجن کا تعامل کرکے نائٹروجن مونو آکسائیڈ بنانے کا عمل ایک:", options: ["Always irreversible reaction", "Reversible reaction", "Physical change", "Reaction that never reaches equilibrium"], answer: "Reversible reaction" },
    ];


    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startBtn = document.getElementById('start-btn');
    const nameEntry = document.getElementById('name_entry');
    const phoneEntry = document.getElementById('phone_entry');
    const welcomeMessage = document.getElementById('welcome-message');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = optionsContainer.getElementsByClassName('option-btn');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let shuffledQuestions = [];
    let questionTimer;

    // --- Functions ---

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (userName === "" || phoneNumber === "") {
            alert("Please enter both your name and phone number.");
            return;
        }

        loginScreen.style.display = 'none';
        quizScreen.style.display = 'flex';
        welcomeMessage.textContent = `Welcome, ${userName}!`;
        
        // Reset and start quiz
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        scoreLabel.textContent = `Score: 0`;
        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5);
        
        displayQuestion();
    }

    function displayQuestion() {
        // Clear previous feedback and styles
        feedbackLabel.textContent = '';
        feedbackLabel.className = '';
        Array.from(optionButtons).forEach(btn => {
            btn.disabled = false;
            btn.className = 'option-btn';
        });

        if (currentQuestionIndex >= shuffledQuestions.length) {
            showFinalResults();
            return;
        }

        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const qData = shuffledQuestions[currentQuestionIndex];
        
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const options = [...qData.options].sort(() => Math.random() - 0.5);
        for (let i = 0; i < optionButtons.length; i++) {
            optionButtons[i].textContent = options[i];
            optionButtons[i].onclick = () => checkAnswer(options[i]);
        }
    }

    function checkAnswer(selectedOption) {
        clearTimeout(questionTimer);
        Array.from(optionButtons).forEach(btn => btn.disabled = true);

        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedOption === correctAnswer) {
            score += 5;
            correctAnswersCount++;
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.className = 'correct';
        } else {
            incorrectAnswersCount++;
            feedbackLabel.textContent = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackLabel.className = 'wrong';
        }
        
        // Highlight answers
        Array.from(optionButtons).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedOption) {
                btn.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        questionTimer = setTimeout(nextQuestion, 3000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQuestions = shuffledQuestions.length;
        const totalPossibleScore = totalQuestions * 5;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalPossibleScore}\n` +
                        `تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔`;
        alert(message);
        
        // Go back to login screen
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'block';
    }

    function showRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${attempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentage.toFixed(2)}%`;
        
        recordModal.style.display = 'block';
    }

    function printRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `--------------------------\n` +
            `Chapter: Chemical Equilibrium\n` +
            `Questions Attempted: ${attempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Final Score: ${score}\n` +
            `Percentage: ${percentage.toFixed(2)}%\n` +
            `--------------------------\n`;
            
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${userName}_Equilibrium_Record.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    }


    // --- Event Listeners ---
    startBtn.addEventListener('click', startQuiz);
    viewRecordBtn.addEventListener('click', showRecord);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});