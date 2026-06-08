// ==========================================
// GRAMMAR APP LOGIC (السلامة اللغوية)
// ==========================================

window.openGrammarActivity = function(activityId) {
    console.log("Opening grammar activity:", activityId);
    
    const grid = document.querySelector('#app-grammar .activities-grid');
    const container = document.getElementById('grammar-activity-container');
    
    if(grid) grid.style.display = 'none';
    if(container) container.classList.remove('hidden');

    let content = '';
    const headerHtml = `
        <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            العودة للأنشطة
        </button>
    `;

    switch(activityId) {
        case 'grammar-act-1':
            content = renderGrammarAct1();
            break;
        case 'grammar-act-2':
            content = renderGrammarAct2();
            break;
        case 'grammar-act-3':
            content = renderGrammarAct3();
            break;
        case 'grammar-act-4':
            content = renderGrammarAct4();
            break;
        default:
            content = `<p>النشاط قيد التطوير...</p>`;
    }

    if(container) container.innerHTML = headerHtml + content;
    
    if(activityId === 'grammar-act-1') initGrammarDragAndDrop();
    if(activityId === 'grammar-act-3') initGrammarSortingDragAndDrop();
};

// --- Activity 1: قطار الإعراب (Grammar Train) ---
window.grammarTrainSentences = [
    {
        sentence: "شَرِبَ الْوَلَدُ الْحَلِيبَ",
        words: [
            { id: 'w1', text: 'شَرِبَ', type: 'فعل' },
            { id: 'w2', text: 'الْوَلَدُ', type: 'فاعل' },
            { id: 'w3', text: 'الْحَلِيبَ', type: 'مفعول به' }
        ],
        slots: ['فعل', 'فاعل', 'مفعول به']
    },
    {
        sentence: "السَّمَاءُ صَافِيَةٌ",
        words: [
            { id: 'w1', text: 'السَّمَاءُ', type: 'مبتدأ' },
            { id: 'w2', text: 'صَافِيَةٌ', type: 'خبر' }
        ],
        slots: ['مبتدأ', 'خبر']
    },
    {
        sentence: "ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ",
        words: [
            { id: 'w1', text: 'ذَهَبَ', type: 'فعل' },
            { id: 'w2', text: 'الطَّالِبُ', type: 'فاعل' },
            { id: 'w3', text: 'إِلَى', type: 'حرف جر' },
            { id: 'w4', text: 'الْمَدْرَسَةِ', type: 'اسم مجرور' }
        ],
        slots: ['فعل', 'فاعل', 'حرف جر', 'اسم مجرور']
    },
    {
        sentence: "يَقْرَأُ التِّلْمِيذُ الْقِصَّةَ",
        words: [
            { id: 'w1', text: 'يَقْرَأُ', type: 'فعل' },
            { id: 'w2', text: 'التِّلْمِيذُ', type: 'فاعل' },
            { id: 'w3', text: 'الْقِصَّةَ', type: 'مفعول به' }
        ],
        slots: ['فعل', 'فاعل', 'مفعول به']
    },
    {
        sentence: "الْكِتَابُ مُفِيدٌ",
        words: [
            { id: 'w1', text: 'الْكِتَابُ', type: 'مبتدأ' },
            { id: 'w2', text: 'مُفِيدٌ', type: 'خبر' }
        ],
        slots: ['مبتدأ', 'خبر']
    },
    {
        sentence: "عَادَ الْمُسَافِرُ مِنَ الرِّحْلَةِ",
        words: [
            { id: 'w1', text: 'عَادَ', type: 'فعل' },
            { id: 'w2', text: 'الْمُسَافِرُ', type: 'فاعل' },
            { id: 'w3', text: 'مِنَ', type: 'حرف جر' },
            { id: 'w4', text: 'الرِّحْلَةِ', type: 'اسم مجرور' }
        ],
        slots: ['فعل', 'فاعل', 'حرف جر', 'اسم مجرور']
    },
    {
        sentence: "رَسَمَ الْفَنَّانُ لَوْحَةً",
        words: [
            { id: 'w1', text: 'رَسَمَ', type: 'فعل' },
            { id: 'w2', text: 'الْفَنَّانُ', type: 'فاعل' },
            { id: 'w3', text: 'لَوْحَةً', type: 'مفعول به' }
        ],
        slots: ['فعل', 'فاعل', 'مفعول به']
    },
    {
        sentence: "الشَّجَرَةُ مُثْمِرَةٌ",
        words: [
            { id: 'w1', text: 'الشَّجَرَةُ', type: 'مبتدأ' },
            { id: 'w2', text: 'مُثْمِرَةٌ', type: 'خبر' }
        ],
        slots: ['مبتدأ', 'خبر']
    }
];

if (typeof window.currentGrammarTrainIdx === 'undefined') window.currentGrammarTrainIdx = 0;

window.renderGrammarAct1 = function() {
    if (window.currentGrammarTrainIdx >= window.grammarTrainSentences.length) {
        return `
            <div class="activity-wrapper" style="text-align: center;">
                <h2 style="color: var(--primary); margin-bottom: 1rem;">أحسنت يا بطل الإعراب! 🚂</h2>
                <p style="font-size: 1.2rem; margin-bottom: 2rem;">لقد أكملت جميع الجمل بنجاح.</p>
                <button class="submit-btn" onclick="window.currentGrammarTrainIdx = 0; updateGrammarAct1Content()">العب مجدداً</button>
            </div>
        `;
    }

    const data = window.grammarTrainSentences[window.currentGrammarTrainIdx];
    let shuffledWords = [...data.words].sort(() => Math.random() - 0.5);
    
    let wordsHtml = shuffledWords.map(w => `
        <div class="draggable-word" draggable="true" data-id="${w.id}" data-type="${w.type}">${w.text}</div>
    `).join('');
    
    let slotsHtml = data.slots.map((slot, idx) => `
        <div class="train-car-container">
            <div class="train-slot" data-expected="${slot}">
                <span class="slot-placeholder">ضع الكلمة هنا</span>
            </div>
            <div class="train-car-body">
                <div class="car-label">${slot}</div>
                <div class="wheels">
                    <div class="wheel"></div>
                    <div class="wheel"></div>
                </div>
            </div>
        </div>
    `).join('<div class="train-connector"></div>');

    return `
        <div class="activity-wrapper">
            <div style="margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px; text-align: center;">
                <h2 class="activity-title" style="margin: 0; display: inline-block;">قطار الإعراب</h2>
            </div>
            
            <p class="activity-desc" style="text-align:center;">اسحب الكلمات وضعها في عربة القطار المناسبة لموقعها الإعرابي.</p>
            
            <div class="sentence-display">"${data.sentence}"</div>
            
            <div class="words-bank" id="grammar-words-bank">
                ${wordsHtml}
            </div>
            
            <div class="train-wrapper" id="grammar-train-slots">
                <div class="train-engine">🚂</div>
                <div class="train-connector"></div>
                ${slotsHtml}
            </div>

            <button id="train-submit-btn" class="submit-btn" onclick="checkGrammarTrain()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                تحقق من الإجابة
            </button>
            <div id="train-feedback" class="feedback-msg"></div>
        </div>
    `;
};

window.nextGrammarTrain = function() {
    window.currentGrammarTrainIdx++;
    updateGrammarAct1Content();
};

window.updateGrammarAct1Content = function() {
    const container = document.getElementById('grammar-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderGrammarAct1();
        initGrammarDragAndDrop();
    }
};

window.initGrammarDragAndDrop = function() {
    const draggables = document.querySelectorAll('.draggable-word');
    const slots = document.querySelectorAll('.train-slot');
    const bank = document.getElementById('grammar-words-bank');

    const updatePlaceholders = () => {
        slots.forEach(slot => {
            const hasWord = slot.querySelector('.draggable-word');
            const placeholder = slot.querySelector('.slot-placeholder');
            if (placeholder) {
                placeholder.style.display = hasWord ? 'none' : 'block';
            }
        });
    };

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', () => {
            draggable.classList.add('dragging');
        });

        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
            updatePlaceholders();
        });
    });

    slots.forEach(slot => {
        slot.addEventListener('dragover', e => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });
        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });
        slot.addEventListener('drop', e => {
            e.preventDefault();
            slot.classList.remove('drag-over');
            const draggable = document.querySelector('.dragging');
            if (draggable) {
                // If slot already has a word, move it back to bank
                const existingWord = slot.querySelector('.draggable-word');
                if (existingWord) {
                    bank.appendChild(existingWord);
                }
                slot.appendChild(draggable);
                updatePlaceholders();
            }
        });
    });

    bank.addEventListener('dragover', e => e.preventDefault());
    bank.addEventListener('drop', e => {
        e.preventDefault();
        const draggable = document.querySelector('.dragging');
        if (draggable) {
            bank.appendChild(draggable);
            updatePlaceholders();
        }
    });

    updatePlaceholders();
};

window.checkGrammarTrain = function() {
    const slots = document.querySelectorAll('.train-slot');
    const feedback = document.getElementById('train-feedback');
    let isCorrect = true;
    let allFilled = true;

    slots.forEach(slot => {
        const expected = slot.getAttribute('data-expected');
        const word = slot.querySelector('.draggable-word');
        if (!word) {
            allFilled = false;
        } else {
            const type = word.getAttribute('data-type');
            if (type !== expected) {
                isCorrect = false;
                word.classList.add('shake');
                setTimeout(() => word.classList.remove('shake'), 500);
            }
        }
    });

    if (!allFilled) {
        feedback.innerHTML = '<span style="color: #f59e0b;">الرجاء ملء جميع العربات بالكلمات أولاً.</span>';
        return;
    }

    if (isCorrect) {
        feedback.innerHTML = '<span style="color: #10b981;">🎉 ممتاز! إعرابك صحيح، القطار جاهز للانطلاق.</span>';
        document.querySelector('.train-wrapper').classList.add('train-move');
        const submitBtn = document.getElementById('train-submit-btn');
        if (submitBtn) {
            submitBtn.innerHTML = 'التالي ◀';
            submitBtn.onclick = window.nextGrammarTrain;
        }
    } else {
        feedback.innerHTML = '<span style="color: #ef4444;">❌ يوجد خطأ في الإعراب، حاول تبديل الكلمات المتبقية.</span>';
    }
};

// --- Activity 2: صائد الهمزات (Hamza Hunter) ---
window.grammarHamzaQuestions = [
    { text: ".... الطالب من نومه مبكراً.", options: ["استيقظ", "إستيقظ", "أستيقظ"], correct: "استيقظ", explanation: "همزة وصل لأن الفعل سداسي." },
    { text: "يحب المؤمن .... الخير للجميع.", options: ["إعطاء", "اعطاء", "أعطاء"], correct: "إعطاء", explanation: "همزة قطع لأن الفعل رباعي (أعطى)." },
    { text: "جلس الولد على .... البحر.", options: ["شاطئ", "شاطيء", "شاطء"], correct: "شاطئ", explanation: "همزة متطرفة تكتب على الياء لأن ما قبلها مكسور." },
    { text: ".... السماء مليئة بالنجوم.", options: ["إن", "ان", "أن"], correct: "إنّ", options: ["إنّ", "انّ", "أنّ"], explanation: "همزة إن المكسورة في بداية الكلام قطع." },
    { text: "يتألم المريض من .... شديد.", options: ["داء", "دائ", "دائء"], correct: "داء", explanation: "همزة متطرفة على السطر لأن ما قبلها ساكن (ألف مد)." }
];

if (typeof window.currentHamzaIdx === 'undefined') window.currentHamzaIdx = 0;
window.hamzaScore = 0;

window.renderGrammarAct2 = function() {
    window.currentHamzaIdx = 0;
    window.hamzaScore = 0;
    return window.renderHamzaContent();
};

window.renderHamzaContent = function() {
    if (window.currentHamzaIdx >= window.grammarHamzaQuestions.length) {
        const total = window.grammarHamzaQuestions.length;
        const score = window.hamzaScore;
        let titleText, titleColor, emoji;

        if (score === total) {
            titleText = 'أحسنت يا صائد الهمزات!';
            titleColor = '#10b981';
            emoji = '🎯';
        } else if (score >= Math.ceil(total / 2)) {
            titleText = 'جيد! يمكنك تحسين نتيجتك أكثر.';
            titleColor = '#f59e0b';
            emoji = '👍';
        } else {
            titleText = 'تحتاج إلى مزيد من التدريب على الهمزات.';
            titleColor = '#ef4444';
            emoji = '💪';
        }

        return `
            <div class="activity-wrapper" style="text-align: center;">
                <h2 style="color: ${titleColor};">${emoji} ${titleText}</h2>
                <p style="font-size: 1.2rem;">لقد اصطدت <strong>${score}</strong> همزة صحيحة من أصل <strong>${total}</strong>.</p>
                <button class="option-btn" style="background: var(--primary); color: white;" onclick="restartHamzaActivity()">العب مجدداً</button>
            </div>
        `;
    }

    const q = window.grammarHamzaQuestions[window.currentHamzaIdx];
    let optsHtml = q.options.map(opt => `
        <button class="hamza-target" onclick="shootHamza(this, '${opt}', '${q.correct}')">${opt}</button>
    `).join('');

    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">صائد الهمزات 🎯</h2>
            <p class="activity-desc" style="text-align:center;">اقرأ الجملة واختر الكلمة ذات الهمزة الصحيحة لإكمالها.</p>
            
            <div style="font-size: 1.5rem; text-align: center; margin: 2rem 0; padding: 1rem; background: var(--background); border-radius: 8px;">
                ${q.text.replace('....', '<span id="hamza-blank" style="border-bottom: 2px dashed var(--primary); display: inline-block; width: 80px;"></span>')}
            </div>
            
            <div class="hamza-targets-container">
                ${optsHtml}
            </div>
            
            <div id="hamza-feedback" class="feedback-msg"></div>
            <button id="hamza-next-btn" class="submit-btn" style="display:none; margin-top: 1rem;" onclick="nextHamzaQ()">السؤال التالي ▶</button>
        </div>
    `;
};

window.restartHamzaActivity = function() {
    window.currentHamzaIdx = 0;
    window.hamzaScore = 0;
    const container = document.getElementById('grammar-activity-container');
    if (container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderHamzaContent();
    }
};

window.renderGrammarAct2Content = function() {
    const container = document.getElementById('grammar-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderHamzaContent();
    }
};

window.shootHamza = function(btn, chosen, correct) {
    if (btn.classList.contains('disabled')) return;
    
    document.querySelectorAll('.hamza-target').forEach(b => b.classList.add('disabled'));
    
    const feedback = document.getElementById('hamza-feedback');
    const blank = document.getElementById('hamza-blank');
    
    if (chosen === correct) {
        btn.classList.add('hit-correct');
        blank.innerText = chosen;
        blank.style.color = '#10b981';
        blank.style.borderBottom = 'none';
        feedback.innerHTML = '<span style="color: #10b981;">✔️ رائع! اختيار صحيح.</span>';
        window.hamzaScore++;
    } else {
        btn.classList.add('hit-wrong');
        feedback.innerHTML = '<span style="color: #ef4444;">❌ خطأ! الكلمة الصحيحة هي (' + correct + ')</span>';
    }
    
    document.getElementById('hamza-next-btn').style.display = 'inline-flex';
};

window.nextHamzaQ = function() {
    window.currentHamzaIdx++;
    window.renderGrammarAct2Content();
};


// --- Activity 3: سلة التصنيفات (Sorting Baskets) ---
window.grammarSortingWords = [
    { text: "مَدْرَسَة", type: "اسم" },
    { text: "يَلْعَبُ", type: "فعل" },
    { text: "فِي", type: "حرف" },
    { text: "كِتَاب", type: "اسم" },
    { text: "قَرَأَ", type: "فعل" },
    { text: "عَلَى", type: "حرف" },
    { text: "جَمِيل", type: "اسم" },
    { text: "ثُمَّ", type: "حرف" }
];

window.renderGrammarAct3 = function() {
    let shuffled = [...window.grammarSortingWords].sort(() => Math.random() - 0.5);
    
    let wordsHtml = shuffled.map(w => `
        <div class="sort-word" draggable="true" data-type="${w.type}">${w.text}</div>
    `).join('');

    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">سلة التصنيفات 🧺</h2>
            <p class="activity-desc" style="text-align:center;">اسحب كل كلمة وقم برميها في السلة المناسبة لها.</p>
            
            <div class="sorting-words-bank" id="sorting-bank">
                ${wordsHtml}
            </div>
            
            <div class="baskets-container">
                <div class="basket" data-accept="اسم">
                    <div class="basket-icon">🧺</div>
                    <div class="basket-label">اسم</div>
                </div>
                <div class="basket" data-accept="فعل">
                    <div class="basket-icon">🧺</div>
                    <div class="basket-label">فعل</div>
                </div>
                <div class="basket" data-accept="حرف">
                    <div class="basket-icon">🧺</div>
                    <div class="basket-label">حرف</div>
                </div>
            </div>
            
            <div id="sorting-feedback" class="feedback-msg"></div>
            <button class="submit-btn" style="margin-top: 2rem;" onclick="resetGrammarSorting()">إعادة اللعب</button>
        </div>
    `;
};

window.initGrammarSortingDragAndDrop = function() {
    const draggables = document.querySelectorAll('.sort-word');
    const baskets = document.querySelectorAll('.basket');
    const feedback = document.getElementById('sorting-feedback');

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', () => {
            draggable.classList.add('dragging');
        });
        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
        });
    });

    baskets.forEach(basket => {
        basket.addEventListener('dragover', e => {
            e.preventDefault();
            basket.classList.add('drag-over');
        });
        basket.addEventListener('dragleave', () => {
            basket.classList.remove('drag-over');
        });
        basket.addEventListener('drop', e => {
            e.preventDefault();
            basket.classList.remove('drag-over');
            const draggable = document.querySelector('.dragging');
            if (draggable) {
                const wordType = draggable.getAttribute('data-type');
                const basketType = basket.getAttribute('data-accept');
                
                if (wordType === basketType) {
                    // Success
                    draggable.style.display = 'none'; // hide it (dropped in basket)
                    feedback.innerHTML = '<span style="color: #10b981;">أحسنت! إجابة صحيحة.</span>';
                    
                    // Check if all done
                    if (document.querySelectorAll('.sort-word[style="display: none;"]').length === draggables.length) {
                        feedback.innerHTML = '<span style="color: #10b981; font-size: 1.5rem;">🎉 رائع! لقد صنفت جميع الكلمات بنجاح.</span>';
                    }
                } else {
                    // Wrong
                    draggable.classList.add('shake');
                    setTimeout(() => draggable.classList.remove('shake'), 500);
                    feedback.innerHTML = '<span style="color: #ef4444;">خطأ! حاول مرة أخرى.</span>';
                }
            }
        });
    });
};

window.resetGrammarSorting = function() {
    const container = document.getElementById('grammar-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderGrammarAct3();
        initGrammarSortingDragAndDrop();
    }
};

// --- Activity 4: عجلة الحركات (Harakat Wheel) ---
window.grammarHarakatQuestions = [
    { sentence: "ذَهَبَ الْوَلَد... إِلَى الْمَدْرَسَةِ", target: "الْوَلَد", correct: "ُ", options: ["ُ", "َ", "ِ", "ْ"], explanation: "الولد فاعل مرفوع وعلامة رفعه الضمة الظاهرة." },
    { sentence: "قَرَأْتُ كِتَاب... مُفِيداً", target: "كِتَاب", correct: "اً", options: ["اً", "ٌ", "ٍ", "ْ"], explanation: "كتاباً مفعول به منصوب وعلامة نصبه الفتحة الظاهرة." },
    { sentence: "نَظَرْتُ إِلَى السَّمَاء...", target: "السَّمَاء", correct: "ِ", options: ["ُ", "َ", "ِ", "ْ"], explanation: "السماء اسم مجرور بـ(إلى) وعلامة جره الكسرة الظاهرة." },
    { sentence: "لَمْ يَكْتُب... الطَّالِبُ الدَّرْسَ", target: "يَكْتُب", correct: "ْ", options: ["ُ", "َ", "ِ", "ْ"], explanation: "يكتب فعل مضارع مجزوم بـ(لم) وعلامة جزمه السكون." }
];

if (typeof window.currentHarakatIdx === 'undefined') window.currentHarakatIdx = 0;

window.renderGrammarAct4 = function() {
    const q = window.grammarHarakatQuestions[window.currentHarakatIdx];
    
    let optsHtml = q.options.map(opt => `
        <button class="haraka-btn" onclick="checkHaraka(this, '${opt}', '${q.correct}', '${q.explanation}')">${opt}</button>
    `).join('');

    return `
        <div class="activity-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                <button onclick="prevHaraka()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);">▶</button>
                <h2 class="activity-title" style="margin: 0; text-align: center;">عجلة الحركات 🎡</h2>
                <button onclick="nextHaraka()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);">◀</button>
            </div>
            
            <p class="activity-desc" style="text-align:center;">اختر الحركة الإعرابية الصحيحة للحرف الأخير من الكلمة الملونة.</p>
            
            <div style="font-size: 1.8rem; text-align: center; margin: 3rem 0; padding: 1rem; background: var(--surface); border-radius: 8px; box-shadow: var(--shadow-sm); font-family: 'Cairo';">
                ${q.sentence.replace(q.target + '...', `<span style="color: var(--primary); font-weight: bold;">${q.target}<span id="haraka-blank" style="color: #ef4444;">_</span></span>`)}
            </div>
            
            <div class="harakat-container" style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem;">
                ${optsHtml}
            </div>
            
            <div id="haraka-feedback" class="feedback-msg" style="min-height: 3rem;"></div>
        </div>
    `;
};

window.checkHaraka = function(btn, chosen, correct, explanation) {
    document.querySelectorAll('.haraka-btn').forEach(b => b.style.pointerEvents = 'none');
    const feedback = document.getElementById('haraka-feedback');
    const blank = document.getElementById('haraka-blank');
    
    blank.innerText = chosen;
    
    if (chosen === correct) {
        btn.style.background = '#10b981';
        btn.style.color = 'white';
        blank.style.color = '#10b981';
        feedback.innerHTML = `
            <div style="color: #10b981; margin-bottom: 0.5rem;">✔️ رائع! إجابة صحيحة.</div>
            <div style="font-size: 1rem; color: var(--text-main); background: rgba(16, 185, 129, 0.1); padding: 0.5rem; border-radius: 4px;">السبب: ${explanation}</div>
        `;
    } else {
        btn.style.background = '#ef4444';
        btn.style.color = 'white';
        feedback.innerHTML = '<span style="color: #ef4444;">❌ خطأ! الحركة غير مناسبة للموقع الإعرابي.</span>';
        setTimeout(() => {
            document.querySelectorAll('.haraka-btn').forEach(b => {
                b.style.pointerEvents = 'auto';
                b.style.background = 'var(--background)';
                b.style.color = 'var(--primary)';
            });
            blank.innerText = '_';
            feedback.innerHTML = '';
        }, 2000);
    }
};

window.nextHaraka = function() {
    window.currentHarakatIdx = (window.currentHarakatIdx + 1) % window.grammarHarakatQuestions.length;
    updateGrammarAct4Content();
};

window.prevHaraka = function() {
    window.currentHarakatIdx = (window.currentHarakatIdx - 1 + window.grammarHarakatQuestions.length) % window.grammarHarakatQuestions.length;
    updateGrammarAct4Content();
};

window.updateGrammarAct4Content = function() {
    const container = document.getElementById('grammar-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-grammar .activities-grid', 'grammar-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderGrammarAct4();
    }
};
