// Theme Toggle Logic
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        htmlEl.setAttribute('data-theme', 'dark');
    }
} catch(e) { console.warn("Local storage blocked"); }

if(themeBtn) {
    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', newTheme);
        try { localStorage.setItem('theme', newTheme); } catch(e) {}
    });
}

// View Navigation Logic
window.navigateTo = function(viewId) {
    console.log("Navigating to:", viewId);
    try {
        // Hide all views instantly
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active-view');
            view.classList.add('hidden');
        });

        if(viewId === 'app-speaking') {
            const actContainer = document.getElementById('activity-container');
            if(actContainer) actContainer.classList.add('hidden');
            const grid = document.querySelector('.activities-grid');
            if(grid) grid.style.display = 'grid';
        }

        if(viewId === 'app-reading') {
            const actContainer = document.getElementById('reading-activity-container');
            if(actContainer) actContainer.classList.add('hidden');
            const grid = document.querySelector('.reading-grid');
            if(grid) grid.style.display = 'grid';
        }

        if(viewId === 'app-writing') {
            const actContainer = document.getElementById('writing-activity-container');
            if(actContainer) actContainer.classList.add('hidden');
            const grid = document.querySelector('#app-writing .activities-grid');
            if(grid) grid.style.display = 'grid';
        }


        // Show target view
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.remove('hidden');
            targetView.classList.add('active-view');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (err) {
        console.error("Error during navigation:", err);
    }
}

window.openActivity = function(activityId) {
    console.log("Opening activity:", activityId);
    let isReading = activityId.startsWith('reading-');
    
    const gridSelector = isReading ? '.reading-grid' : '.activities-grid';
    const containerId = isReading ? 'reading-activity-container' : 'activity-container';
    
    const grid = document.querySelector(gridSelector);
    const container = document.getElementById(containerId);
    
    if(grid) grid.style.display = 'none';
    if(container) container.classList.remove('hidden');

    let content = '';
    const headerHtml = `
        <button class="btn-back" onclick="closeActivity('${gridSelector}', '${containerId}')" style="margin-bottom: 2rem;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            العودة للأنشطة
        </button>
    `;

    switch(activityId) {
        case 'speaking-act-1':
             window.audioStories = [
                 {
                     title: "قصة الأسد والفأر",
                     audioFile: "story.mp3",
                     questions: [
                         {
                             q: "ما هو المغزى الأساسي من القصة؟",
                             options: [
                                 { text: "لا يجب أن ننام في الغابة.", correct: false },
                                 { text: "لا تستهن بالضعيف فربما ينفعك يوماً.", correct: true },
                                 { text: "الأسد هو ملك الغابة دائماً.", correct: false }
                             ]
                         },
                         {
                             q: "من هو الحيوان الذي ساعد الأسد في النهاية؟",
                             options: [
                                 { text: "الفيل", correct: false },
                                 { text: "الثعلب", correct: false },
                                 { text: "الفأر", correct: true }
                             ]
                         },
                         {
                             q: "كيف ساعد الفأر الأسد؟",
                             options: [
                                 { text: "زأر بصوت عالٍ ليخيف الصيادين.", correct: false },
                                 { text: "قضم حبال الشبكة بأسنانه الحادة.", correct: true },
                                 { text: "أحضر له طعاماً وشراباً.", correct: false }
                             ]
                         },
                         {
                             q: "لماذا سخر الأسد من الفأر في بداية القصة؟",
                             options: [
                                 { text: "لأنه اعتقد أن الفأر الصغير لا يمكنه مساعدة أسد قوي.", correct: true },
                                 { text: "لأن الفأر لم يكن يعرف التحدث.", correct: false },
                                 { text: "لأن الفأر طلب منه طعاماً.", correct: false }
                             ]
                         }
                     ]
                 },
                 {
                     title: "قصة الغراب والجرة",
                     audioFile: "story2.mp3",
                     questions: [
                         {
                             q: "كيف استطاع الغراب أن يشرب الماء؟",
                             options: [
                                 { text: "رمى الحجارة في الجرة ليرتفع الماء.", correct: true },
                                 { text: "كسر الجرة بمنقاره.", correct: false },
                                 { text: "دفع الجرة لتسقط على الأرض.", correct: false }
                             ]
                         },
                         {
                             q: "على ماذا تدل تصرفات الغراب؟",
                             options: [
                                 { text: "على الخوف واليأس.", correct: false },
                                 { text: "على الذكاء والمثابرة.", correct: true },
                                 { text: "على الغضب السريع.", correct: false }
                             ]
                         },
                         {
                             q: "لماذا لم يستطع الغراب الشرب من الجرة في البداية؟",
                             options: [
                                 { text: "لأن الماء كان قليلاً في القاع ومنقاره لم يصل إليه.", correct: true },
                                 { text: "لأن الماء كان شديد الملوحة.", correct: false },
                                 { text: "لأن الجرة كانت مغطاة بإحكام.", correct: false }
                             ]
                         },
                         {
                             q: "ماذا نتعلم من هذه القصة عندما نواجه مشكلة صعبة؟",
                             options: [
                                 { text: "أن نستسلم ونبحث عن شيء آخر.", correct: false },
                                 { text: "أن نفكر بهدوء ونستخدم ذكاءنا لحل المشكلة.", correct: true },
                                 { text: "أن ننتظر مساعدة الآخرين دائماً.", correct: false }
                             ]
                         }
                     ]
                 },
                 {
                     title: "قصة الفلاح ونهر النيل",
                     audioFile: "story3.mp3",
                     questions: [
                         {
                             q: "أين كان الفلاح يزرع أرضه؟",
                             options: [
                                 { text: "على ضفاف نهر النيل في مصر.", correct: true },
                                 { text: "في وسط الصحراء الجافة.", correct: false },
                                 { text: "في قمة الجبل العالي.", correct: false }
                             ]
                         },
                         {
                             q: "ما هي المحاصيل التي اشتهر الفلاح بزراعتها في أرضه الطيبة؟",
                             options: [
                                 { text: "التفاح والكرز.", correct: false },
                                 { text: "القمح والقطن.", correct: true },
                                 { text: "الموز والأناناس.", correct: false }
                             ]
                         },
                         {
                             q: "ماذا فعل الفلاح عندما لاحظ أن مياه النهر قد انحسرت قليلاً؟",
                             options: [
                                 { text: "ترك أرضه وسافر بعيداً.", correct: false },
                                 { text: "قام بحفر قناة صغيرة بحكمة لتروي زرعه.", correct: true },
                                 { text: "جلس يبكي وينتظر نزول المطر.", correct: false }
                             ]
                         },
                         {
                             q: "ما هي القيمة التي نتعلمها من قصة الفلاح المصري؟",
                             options: [
                                 { text: "الكسل والاعتماد على الآخرين.", correct: false },
                                 { text: "الصبر والعمل الجاد والمحافظة على مياه النيل.", correct: true },
                                 { text: "الإسراف في استخدام المياه.", correct: false }
                             ]
                         }
                     ]
                 }
             ];
             
             if(typeof window.currentStoryIdx === 'undefined') {
                 window.currentStoryIdx = 0;
             }

             window.renderStory = function() {
                 const story = window.audioStories[window.currentStoryIdx];
                 
                 let questionsHtml = '';
                 story.questions.forEach((q, qIdx) => {
                     let optsHtml = q.options.map((opt, oIdx) => 
                         `<button class="option-btn" onclick="checkAnswer(this, ${opt.correct})" style="margin-bottom: 0.5rem;">${opt.text}</button>`
                     ).join('');
                     questionsHtml += `
                        <div class="question-block" style="margin-bottom: 1.5rem; padding: 1rem; background: var(--background); border-radius: 8px; border-right: 4px solid var(--primary);">
                            <div class="question" style="color:var(--primary); font-weight:bold; margin-bottom: 1rem;">${qIdx + 1}. ${q.q}</div>
                            <div class="options" style="display:flex; flex-direction:column;">
                                ${optsHtml}
                            </div>
                        </div>
                     `;
                 });

                 return `
                    <div class="activity-wrapper">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                            <button onclick="prevStory()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="القصة السابقة">▶</button>
                            <h2 class="activity-title" style="margin: 0; text-align: center;">${story.title}</h2>
                            <button onclick="nextStory()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="القصة التالية">◀</button>
                        </div>
                        <p class="activity-desc" style="text-align: center;">استمع بتمعن للقصة باستخدام المشغل التفاعلي، ثم أجب عن الأسئلة أدناه.</p>
                        
                        <div class="audio-player-container">
                            <button class="play-btn" id="audioBtn" onclick="playSimulator(this, '${story.audioFile}')">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                            </button>
                            <div class="audio-waveform" id="audioWave"></div>
                            <span class="audio-time" id="audioTime">00:00 / 00:00</span>
                        </div>

                        <div class="quiz-container" id="quizContainer" style="display:none; margin-top: 2rem;">
                            <h3 style="margin-bottom: 1rem; color: var(--text-main);">اختبر فهمك:</h3>
                            ${questionsHtml}
                            <div style="text-align: center; margin-top: 2rem;">
                                <button class="option-btn" style="background: var(--primary); color: white; border: none; padding: 0.8rem 2rem; font-size: 1.1rem; display: inline-flex; align-items: center; justify-content: center; gap: 8px;" onclick="retryStory()">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                                    إعادة المحاولة والاستماع
                                </button>
                            </div>
                        </div>
                    </div>
                 `;
             };

             content = `<div id="story-container">${window.renderStory()}</div>`;
             break;
        case 'speaking-act-2':
             window.pronunciationSentences = [
                 { text: "اقْرَأْ كِتَابَكَ كَفَى بِنَفْسِكَ الْيَوْمَ عَلَيْكَ حَسِيبًا", targets: ["كتابك", "حسيبا", "نفسك", "اليوم"] },
                 { text: "العَقْلُ السَّلِيمُ فِي الجِسْمِ السَّلِيمِ", targets: ["العقل", "السليم", "الجسم"] },
                 { text: "مَنْ جَدَّ وَجَدَ وَمَنْ زَرَعَ حَصَدَ", targets: ["جد", "وجد", "زرع", "حصد"] },
                 { text: "العِلْمُ نُورٌ وَالجَهْلُ ظَلَامٌ", targets: ["العلم", "نور", "الجهل", "ظلام"] },
                 { text: "الصِّدْقُ طُمَأْنِينَةٌ وَالكَذِبُ رِيبَةٌ", targets: ["الصدق", "طمأنينة", "الكذب", "ريبة"] }
             ];
             window.currentSentenceIdx = 0;
             content = `
                <div class="activity-wrapper">
                    <h2 class="activity-title">مختبر النطق السليم</h2>
                    <p class="activity-desc">اقرأ الجملة التالية، ثم اضغط على زر الميكروفون وانطقها بصوت واضح.</p>
                    
                    <div style="background: var(--background); padding: 1.5rem; border-radius: 8px; text-align:center; font-size: 1.5rem; color: var(--primary); margin-bottom: 2rem; font-weight: bold; position: relative; display: flex; align-items: center; justify-content: space-between;">
                        <button onclick="prevSentence()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary); padding: 0.5rem;" title="الجملة السابقة">▶</button>
                        <span id="sentence-display" style="flex: 1; margin: 0 1rem;">"${window.pronunciationSentences[0].text}"</span>
                        <button onclick="nextSentence()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary); padding: 0.5rem;" title="الجملة التالية">◀</button>
                    </div>

                    <div class="recording-ui">
                        <button class="mic-btn" onclick="toggleRecording(this)">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                        </button>
                        <p id="mic-status" style="color: var(--text-muted); font-size: 1.1rem;">اضغط للتسجيل</p>
                        <div id="pronunciation-timer-container" style="display:none; width: 100%; max-width: 300px; margin: 1rem auto 0; background: #e2e8f0; border-radius: 99px; height: 12px; overflow: hidden;">
                            <div id="pronunciation-timer-bar" style="width: 100%; height: 100%; background: var(--primary); transition: width 0.1s linear, background-color 0.3s;"></div>
                        </div>
                    </div>
                </div>
            `;
            break;
        case 'speaking-act-3':
            window.rolePlayScenarios = [
                {
                    title: "في المكتبة",
                    desc: "أنت الآن في المكتبة وتريد استعارة كتاب. القصة تتغير بناءً على اختياراتك.",
                    role: "أمين المكتبة",
                    script: [
                        { bot: "أَهْلًا بِكَ يَا بُنَيَّ فِي مَكْتَبَةِ الْمَدْرَسَةِ، كَيْفَ يُمْكِنُنِي مُسَاعَدَتُكَ الْيَوْمَ؟", options: [
                            { text: "أريد استعارة كتاب عن الفضاء.", correct: true, next: 1 },
                            { text: "أين يمكنني اللعب هنا؟", correct: false, msg: "المكتبة للهدوء والقراءة." }
                        ]},
                        { bot: "اخْتِيَارٌ مُمْتَازٌ! كُتُبُ الْفَضَاءِ فِي الطَّابِقِ الثَّانِي. هَلْ لَدَيْكَ بِطَاقَةُ اسْتِعَارَةٍ؟", options: [
                            { text: "نعم، تفضل بطاقتي.", correct: true, next: 2 },
                            { text: "أعطني إياه بسرعة أنا مستعجل.", correct: false, msg: "يجب علينا التحدث بلطف مع الآخرين." }
                        ]},
                        { bot: "تَفَضَّلْ كِتَابَكَ، تَذَكَّرْ أَنْ تُعِيدَهُ الْأُسْبُوعَ الْقَادِمَ لِكَيْ لَا تَتَأَخَّرَ وَشَارِكْهُ مَعَ زُمَلَائِكَ.", options: [
                            { text: "حسناً، شكراً جزيلاً لك.", correct: true, next: -1 },
                            { text: "لن أعيده أبداً.", correct: false, msg: "الكتب ملك للجميع ويجب إعادتها." }
                        ]}
                    ]
                },
                {
                    title: "في المتجر",
                    desc: "أنت الآن في المتجر وتريد شراء بعض الفواكه الصحية.",
                    role: "البائع",
                    script: [
                        { bot: "مَرْحَبًا بِكَ! لَدَيْنَا فَوَاكِهُ طَازَجَةٌ الْيَوْمَ. مَاذَا تَشْتَهِي؟", options: [
                            { text: "أريد كيلو من التفاح الأحمر من فضلك.", correct: true, next: 1 },
                            { text: "هل لديكم ألعاب فيديو؟", correct: false, msg: "عذراً، هذا متجر لبيع الخضار والفواكه فقط." }
                        ]},
                        { bot: "بِالتَّأْكِيدِ، التُّفَّاحُ لَذِيذٌ جِدًّا. هَلْ تُرِيدُ شَيْئًا آخَرَ مَعَهُ؟", options: [
                            { text: "نعم، أضف الموز أيضاً.", correct: true, next: 2 },
                            { text: "لا أريد دفع الثمن.", correct: false, msg: "يجب علينا دفع ثمن الأشياء التي نشتريها." }
                        ]},
                        { bot: "تَفَضَّلْ طَلَبَكَ، الْحِسَابُ عَشَرَةُ جُنَيْهَاتٍ. شُكْرًا لِزِيَارَتِكَ!", options: [
                            { text: "تفضل النقود، طاب يومك.", correct: true, next: -1 },
                            { text: "سآخذها وأجري سريعاً.", correct: false, msg: "الأمانة من أخلاق المسلم يا بني." }
                        ]}
                    ]
                },
                {
                    title: "مع المعلم",
                    desc: "تريد الاستفسار عن درس لم تفهمه جيداً.",
                    role: "المعلم",
                    script: [
                        { bot: "أَهْلًا يَا بُنَيَّ، أَرَاكَ مُهْتَمًّا بِالدَّرْسِ. هَلْ لَدَيْكَ أَيُّ سُؤَالٍ؟", options: [
                            { text: "نعم يا معلمي، لم أفهم قاعدة الفاعل جيداً.", correct: true, next: 1 },
                            { text: "متى سينتهي الدرس؟ أنا مللت.", correct: false, msg: "الصبر مفتاح العلم، ويجب احترام وقت المعلم." }
                        ]},
                        { bot: "لَا بَأْسَ، الْفَاعِلُ هُوَ مَنْ قَامَ بِالْفِعْلِ وَيَكُونُ مَرْفُوعًا دَائِمًا. هَلِ اتَّضَحَتِ الصُّورَةُ؟", options: [
                            { text: "نعم شكراً لك، سأتدرب على الأمثلة.", correct: true, next: 2 },
                            { text: "هذا صعب جداً لا أريد التعلم.", correct: false, msg: "بالمثابرة يصبح كل صعب سهلاً." }
                        ]},
                        { bot: "بَارَكَ اللَّهُ فِيكَ، أَنْتَ طَالِبٌ مُجْتَهِدٌ. نَلْتَقِي فِي الْحِصَّةِ الْقَادِمَةِ.", options: [
                            { text: "شكراً لك يا معلمي، إلى اللقاء.", correct: true, next: -1 },
                            { text: "وداعاً أيها الرجل.", correct: false, msg: "خاطب معلمك بأدب ووقار." }
                        ]}
                    ]
                }
            ];

            if (typeof window.currentScenarioIdx === 'undefined') window.currentScenarioIdx = 0;

            window.renderScenario = function() {
                const scenario = window.rolePlayScenarios[window.currentScenarioIdx];
                window.chatStep = 0;
                
                return `
                    <div class="activity-wrapper">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
                            <button onclick="prevScenario()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الموقف السابق">▶</button>
                            <h2 class="activity-title" style="margin: 0; text-align: center;">تبادل الأدوار: ${scenario.title}</h2>
                            <button onclick="nextScenario()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الموقف التالي">◀</button>
                        </div>
                        <p class="activity-desc" style="text-align: center;">${scenario.desc}</p>
                        
                        <div class="chat-container">
                            <div id="chat-msgs"></div>
                            <div id="chat-options" style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1rem; justify-content:center;"></div>
                        </div>
                    </div>
                `;
            };

            content = `<div id="scenario-container">${window.renderScenario()}</div>`;
            setTimeout(() => window.renderChat(), 100);
            break;
        case 'speaking-act-4':
             window.radioParagraphs = [
                 { text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. مُدِيرَنَا الْفَاضِلَ، مُعَلِّمِينَا الْأَجِلَّاءَ، زُمَلَائِي الطُّلَّابَ. يُسْعِدُنَا أَنْ نُقَدِّمَ إِذَاعَتَنَا مِنْ رِحَابِ مَدْرَسَتِنَا الْمِصْرِيَّةِ الْعَرِيقَةِ، وَلْنَبْدَأْ مَعَ خَيْرِ كَلَامٍ، آيَاتٍ مِنَ الذِّكْرِ الْحَكِيمِ.", audio: "radio0.mp3", anchors: ["بسم", "مديرنا", "إذاعتنا", "المصرية", "الذكر"] },
                 { text: "وَالْآنَ مَعَ قَبَسٍ مِنْ نُورِ النُّبُوَّةِ، وَالْحَدِيثِ الشَّرِيفِ؛ لِنَتَعَلَّمَ مِنْهُ حُسْنَ الْخُلُقِ وَطِيبَ الْمُعَامَلَةِ مَعَ جِيرَانِنَا فِي مِصْرِنَا الْحَبِيبَةِ.", audio: "radio1.mp3", anchors: ["قبس", "الحديث", "الخلق", "جيراننا", "الحبيبة"] },
                 { text: "هَلْ تَعْلَمُ عَزِيزِي الطَّالِبَ، أَنَّ نَهْرَ النِّيلِ هُوَ شِرْيَانُ الْحَيَاةِ فِي بَلَدِنَا مِصْرَ؟ وَأَنَّ أَجْدَادَنَا الْفَرَاعِنَةَ قَامُوا بِبِنَاءِ حَضَارَةٍ عَظِيمَةٍ أَبْهَرَتِ الْعَالَمَ بِعُلُومِهَا.", audio: "radio2.mp3", anchors: ["تعلم", "النيل", "أجدادنا", "الفراعنة", "ببناء", "حضارة"] },
                 { text: "حِكْمَةُ الْيَوْمِ تَقُولُ: الْعِلْمُ يَرْفَعُ بَيْتًا لَا عِمَادَ لَهُ. فَلْنَجْتَهِدْ فِي دُرُوسِنَا لِنَرْفَعَ رَايَةَ وَطَنِنَا مِصْرَ عَالِيًا.", audio: "radio3.mp3", anchors: ["حكمة", "العلم", "بيتا", "راية", "وطننا"] },
                 { text: "وَفِي الْخِتَامِ، نَدْعُو اللَّهَ أَنْ يَحْفَظَ مِصْرَنَا الْغَالِيَةَ، وَأَنْ يُوَفِّقَنَا لِمَا فِيهِ الْخَيْرُ. نَتَمَنَّى لَكُمْ يَوْمًا دِرَاسِيًّا مُثْمِرًا.", audio: "radio4.mp3", anchors: ["الختام", "يحفظ", "الخير", "يوما", "مثمرا"] }
             ];
             
             if (typeof window.currentRadioIdx === 'undefined') window.currentRadioIdx = 0;

             window.renderRadio = function() {
                 const paragraph = window.radioParagraphs[window.currentRadioIdx];
                 return `
                    <div class="activity-wrapper text-center">
                        <div class="podcast-cover">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>
                        </div>
                        <h2 class="activity-title" style="text-align:center;">إذاعة لُغتي الإبداع</h2>
                        <p class="activity-desc" style="text-align:center;">محطتك للتدريب على الإلقاء الإذاعي. اقرأ النشرة وتدرب على التلوين الصوتي.</p>
                        
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                            <button onclick="prevRadio()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الفقرة السابقة">▶</button>
                            <span style="font-weight: bold; color: var(--primary); font-size: 1.2rem;">الفقرة ${window.currentRadioIdx + 1} من ${window.radioParagraphs.length}</span>
                            <button onclick="nextRadio()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الفقرة التالية">◀</button>
                        </div>

                        <div style="text-align:center; margin-bottom: 1rem;">
                            <button class="option-btn" id="radio-audio-btn" style="background: var(--secondary); color: white; display:inline-block; border:none; padding:0.5rem 1rem;" onclick="playRadioModel(this, '${paragraph.audio}')">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle; margin-left:8px;"><path d="M8 5v14l11-7z"/></svg>
                                استمع لنموذج الأداء
                            </button>
                        </div>

                        <div style="background: var(--background); padding: 2rem; border-radius: var(--radius); text-align:justify; line-height: 1.8; font-size:1.2rem; color: var(--text-main); margin-bottom: 2rem; border-right: 4px solid var(--primary);" id="teleprompter">${paragraph.text}</div>

                        <div style="text-align:center;">
                            <button class="option-btn" style="background: var(--primary); color: white; display:inline-block; border:none; padding:1rem 2rem;" onclick="startBroadcast(this)">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-left:8px;"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                                ابدأ البث الإذاعي بصوتك
                            </button>
                        </div>
                    </div>
                 `;
             };
             content = `<div id="radio-container">${window.renderRadio()}</div>`;
            break;
        case 'reading-act-1':
            content = typeof renderReadingAct1 === 'function' ? renderReadingAct1() : `<p>النشاط قيد التطوير...</p>`;
            break;
        case 'reading-act-2':
            content = typeof renderReadingAct2 === 'function' ? renderReadingAct2() : `<p>النشاط قيد التطوير...</p>`;
            break;
        case 'reading-act-3':
            content = typeof renderReadingAct3 === 'function' ? renderReadingAct3() : `<p>النشاط قيد التطوير...</p>`;
            break;
        case 'reading-act-4':
            content = typeof renderReadingAct4 === 'function' ? renderReadingAct4() : `<p>النشاط قيد التطوير...</p>`;
            break;
        default:
            content = `<p>النشاط قيد التطوير...</p>`;
    }

    if(container) container.innerHTML = headerHtml + content;
}

window.closeActivity = function(gridSelector = '.activities-grid', containerId = 'activity-container') {
    const grid = document.querySelector(gridSelector);
    const container = document.getElementById(containerId);
    
    if(container) {
        container.classList.add('hidden');
        container.innerHTML = '';
    }
    if(grid) grid.style.display = 'grid';
}

// Hover effects
document.querySelectorAll('.app-card:not(.disabled)').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// === LOGIC FOR ACTIVITY 1: AUDIO SIMULATOR ===
window.checkAnswer = function(btn, isCorrect) {
    if(isCorrect) {
        btn.classList.add('correct');
        btn.innerHTML += ' <span style="font-size: 0.9em; margin-right: 10px;">✔️ أحسنت!</span>';
    } else {
        btn.classList.add('wrong');
        btn.innerHTML += ' <span style="font-size: 0.9em; margin-right: 10px;">❌ حاول مجدداً</span>';
    }
    const siblings = btn.parentElement.querySelectorAll('.option-btn');
    siblings.forEach(s => s.style.pointerEvents = 'none');
}

window.playSimulator = function(btn, audioFile) {
    const wave = document.getElementById('audioWave');
    const time = document.getElementById('audioTime');
    const quiz = document.getElementById('quizContainer');

    if (window.storyAudio && window.storyAudio.src && !window.storyAudio.src.endsWith(audioFile)) {
         window.storyAudio.pause();
         window.storyAudio = null;
    }

    // Initialize Audio Object on first play
    if (!window.storyAudio) {
        window.storyAudio = new Audio(audioFile);
        window.storyAudio.ontimeupdate = function() {
            let m = Math.floor(window.storyAudio.currentTime / 60);
            let s = Math.floor(window.storyAudio.currentTime % 60);
            time.innerText = `00:${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s} / جاري الاستماع...`;
        };
        window.storyAudio.onended = function() {
            btn.classList.remove('playing');
            btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
            wave.classList.remove('animating');
            time.innerText = "انتهت القصة بنجاح!";
            quiz.style.display = 'block';
            window.scrollTo({ top: quiz.offsetTop, behavior: 'smooth' });
        };
    }

    if(btn.classList.contains('playing')) {
        window.storyAudio.pause();
        btn.classList.remove('playing');
        btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
        wave.classList.remove('animating');
        time.innerText = "متوقف مؤقتاً";
        return;
    }

    btn.classList.add('playing');
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    wave.classList.add('animating');
    
    // Play the real MP3 file
    window.storyAudio.play().catch(e => {
        alert("تأكد من وجود ملف " + audioFile + " في المجلد!");
        btn.classList.remove('playing');
        wave.classList.remove('animating');
    });
}

window.nextStory = function() {
    if(window.storyAudio) { window.storyAudio.pause(); window.storyAudio = null; }
    window.currentStoryIdx = (window.currentStoryIdx + 1) % window.audioStories.length;
    document.getElementById('story-container').innerHTML = window.renderStory();
};

window.prevStory = function() {
    if(window.storyAudio) { window.storyAudio.pause(); window.storyAudio = null; }
    window.currentStoryIdx = (window.currentStoryIdx - 1 + window.audioStories.length) % window.audioStories.length;
    document.getElementById('story-container').innerHTML = window.renderStory();
};

window.retryStory = function() {
    if(window.storyAudio) { window.storyAudio.pause(); window.storyAudio = null; }
    document.getElementById('story-container').innerHTML = window.renderStory();
};

// === ARABIC NORMALIZE HELPER ===
window.normalizeArabic = function(text) {
    return text.replace(/[\u0617-\u061A\u064B-\u0652]/g, "") // remove Harakat
               .replace(/[أإآٱ]/g, "ا") // normalize Alef
               .replace(/ة/g, "ه")    // normalize Teh Marbuta
               .replace(/ى/g, "ي")    // normalize Alef Maksura
               .replace(/[^\u0600-\u06FF\s]/g, ""); // remove non-Arabic characters except space
};

// === LOGIC FOR ACTIVITY 2: WEB SPEECH API ===
window.nextSentence = function() {
    if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);
    const timerContainer = document.getElementById('pronunciation-timer-container');
    if(timerContainer) timerContainer.style.display = 'none';

    window.currentSentenceIdx = (window.currentSentenceIdx + 1) % window.pronunciationSentences.length;
    document.getElementById('sentence-display').innerText = '"' + window.pronunciationSentences[window.currentSentenceIdx].text + '"';
    document.getElementById('mic-status').innerText = "اضغط للتسجيل";
    document.getElementById('mic-status').style.color = 'var(--text-muted)';
};

window.prevSentence = function() {
    if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);
    const timerContainer = document.getElementById('pronunciation-timer-container');
    if(timerContainer) timerContainer.style.display = 'none';

    window.currentSentenceIdx = (window.currentSentenceIdx - 1 + window.pronunciationSentences.length) % window.pronunciationSentences.length;
    document.getElementById('sentence-display').innerText = '"' + window.pronunciationSentences[window.currentSentenceIdx].text + '"';
    document.getElementById('mic-status').innerText = "اضغط للتسجيل";
    document.getElementById('mic-status').style.color = 'var(--text-muted)';
};

window.toggleRecording = function(btn) {
    const status = document.getElementById('mic-status');
    const currentSentenceObj = window.pronunciationSentences[window.currentSentenceIdx];
    const timerContainer = document.getElementById('pronunciation-timer-container');
    const timerBar = document.getElementById('pronunciation-timer-bar');
    
    // Check Speech Recognition Support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        status.innerText = "متصفحك لا يدعم التعرف على الصوت. الرجاء استخدام Chrome.";
        status.style.color = '#ef4444';
        return;
    }
    
    if (btn.classList.contains('recording')) return;

    btn.classList.add('recording');
    status.innerText = "في انتظار صلاحية الميكروفون...";
    status.style.color = 'var(--primary)';

    const wordsCount = currentSentenceObj.text.trim().split(/\s+/).length;
    // Calculate dynamic time limit: 2.5s per word, min 8s for kids
    const timeLimitMs = Math.max(8000, Math.ceil(wordsCount * 2500));
    let timeLeftMs = timeLimitMs;
    
    if(timerContainer && timerBar) {
        timerContainer.style.display = 'block';
        timerBar.style.width = '100%';
        timerBar.style.background = 'var(--primary)';
    }

    const recognition = new SpeechRecognition();
    // Setting language to Arabic
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    let timeIsUp = false;

    if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);

    recognition.onstart = function() {
        status.innerText = "أنا أستمع إليك الآن... اقرأ الجملة بوضوح";
        window.pronunciationTimer = setInterval(() => {
            timeLeftMs -= 100;
            let percentage = (timeLeftMs / timeLimitMs) * 100;
            if(timerBar) {
                timerBar.style.width = percentage + '%';
                if (percentage < 30) timerBar.style.background = '#ef4444';
            }
            
            if (timeLeftMs <= 0) {
                clearInterval(window.pronunciationTimer);
                timeIsUp = true;
                try { recognition.stop(); } catch(e) {}
                btn.classList.remove('recording');
                status.innerHTML = `انتهى الوقت! ⏳ استغرقت وقتاً طويلاً.`;
                status.style.color = '#ef4444';
            }
        }, 100);
    };

    try {
        recognition.start();
    } catch(e) { console.error(e); }

    recognition.onresult = function(event) {
        if(timeIsUp) return; // Ignore if time already expired
        if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);
        
        const speechResult = event.results[0][0].transcript.trim();
        console.log("Result:", speechResult);
        
        btn.classList.remove('recording');
        
        // Use word-level diffing instead of just targets to define error types
        const originalText = currentSentenceObj.text;
        const normalizedOriginal = window.normalizeArabic(originalText);
        const normalizedSpoken = window.normalizeArabic(speechResult);

        const originalWords = normalizedOriginal.split(/\s+/).filter(w => w.length > 0);
        const spokenWords = normalizedSpoken.split(/\s+/).filter(w => w.length > 0);
        
        const missingIndices = [];
        originalWords.forEach((word, index) => {
             if (!spokenWords.includes(word)) {
                 missingIndices.push(index);
             }
        });
        
        if (missingIndices.length === 0) {
             status.innerHTML = `رائع! نطقك سليم ومتقن. 🌟<br><small style="color:var(--text-muted);">تم سماع: "${speechResult}"</small>`;
             status.style.color = '#10b981'; // green
        } else {
             // Find original words with diacritics for display
             const rawOriginalWords = originalText.replace(/[."،؛؟!()]/g, "").split(/\s+/).filter(w => w.length > 0);
             const displayMissing = missingIndices.map(idx => rawOriginalWords[idx] || originalWords[idx]);
             const uniqueMissing = [...new Set(displayMissing)];

             status.innerHTML = `هناك أخطاء في النطق لم تكن واضحة. 💬<br>
                <span style="font-size: 1rem;">الكلمات غير الواضحة: <strong style="color: #ef4444;">${uniqueMissing.join(' - ')}</strong></span><br>
                <small style="color:var(--text-muted);">تم سماع: "${speechResult}"</small>`;
             status.style.color = '#f97316'; // orange
        }
    };

    recognition.onerror = function(event) {
        if(timeIsUp) return;
        if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);
        btn.classList.remove('recording');
        if (event.error === 'no-speech') {
            status.innerText = "لم أسمع شيئاً، يرجى التحدث بصوت أعلى وأوضح.";
            status.style.color = '#f59e0b';
        } else if (event.error === 'not-allowed') {
            status.innerText = "الرجاء الموافقة على صلاحية استخدام الميكروفون.";
            status.style.color = '#ef4444';
        } else if (event.error === 'network') {
            status.innerText = "تتطلب هذه الميزة اتصالاً بالإنترنت للتعرف على الصوت.";
            status.style.color = '#ef4444';
        } else {
            status.innerText = "حدث خطأ (" + event.error + "). قم بالمحاولة مجدداً.";
            status.style.color = '#ef4444';
        }
    };
    
    recognition.onspeechend = function() {
        if(window.pronunciationTimer) clearInterval(window.pronunciationTimer);
        recognition.stop();
        if(btn.classList.contains('recording') && !timeIsUp) btn.classList.remove('recording');
    };
}

// === LOGIC FOR ACTIVITY 3: CHAT ENGINE ===
window.renderChat = function() {
    const msgs = document.getElementById('chat-msgs');
    const optionsDiv = document.getElementById('chat-options');
    if(!msgs) return;
    
    const scenario = window.rolePlayScenarios[window.currentScenarioIdx];
    
    if(window.chatStep === -1) {
        optionsDiv.innerHTML = "<div style='color:white; background:var(--grad-green); padding:1rem; border-radius:8px; font-weight:bold; width:100%; text-align:center;'>ممتاز! لقد أكملت المحادثة بنجاح وأدب. 🌟</div>";
        return;
    }
    
    const stepData = scenario.script[window.chatStep];
    
    // Add bot bubble
    const botBubble = document.createElement('div');
    botBubble.className = 'chat-bubble bot';
    botBubble.innerHTML = `<strong>${scenario.role}:</strong> ${stepData.bot}`;
    botBubble.style.opacity = '0';
    botBubble.style.transform = 'translateY(10px)';
    botBubble.style.transition = 'all 0.4s ease';
    msgs.appendChild(botBubble);
    
    // Speak bot message
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        let u = new SpeechSynthesisUtterance(stepData.bot);
        u.lang = 'ar-SA';
        u.rate = 1.0;
        window.speechSynthesis.speak(u);
    }
    
    // Animate in
    setTimeout(() => {
        botBubble.style.opacity = '1';
        botBubble.style.transform = 'translateY(0)';
    }, 50);
    
    // Render options
    optionsDiv.innerHTML = '';
    stepData.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.style.flex = "1";
        btn.innerText = opt.text;
        btn.onclick = () => {
            if(opt.correct) {
                const userBubble = document.createElement('div');
                userBubble.className = 'chat-bubble user';
                userBubble.innerHTML = `<strong>أنت:</strong> ${opt.text}`;
                msgs.appendChild(userBubble);
                optionsDiv.innerHTML = '';
                window.chatStep = opt.next;
                msgs.scrollTop = msgs.scrollHeight;
                setTimeout(() => window.renderChat(), 800);
            } else {
                btn.style.background = '#ef4444';
                btn.style.color = 'white';
                btn.innerText = opt.msg;
            }
        };
        optionsDiv.appendChild(btn);
    });
    msgs.scrollTop = msgs.scrollHeight;
}

window.nextScenario = function() {
    window.currentScenarioIdx = (window.currentScenarioIdx + 1) % window.rolePlayScenarios.length;
    document.getElementById('scenario-container').innerHTML = window.renderScenario();
    setTimeout(() => window.renderChat(), 100);
};

window.prevScenario = function() {
    window.currentScenarioIdx = (window.currentScenarioIdx - 1 + window.rolePlayScenarios.length) % window.rolePlayScenarios.length;
    document.getElementById('scenario-container').innerHTML = window.renderScenario();
    setTimeout(() => window.renderChat(), 100);
};

// === LOGIC FOR ACTIVITY 4: TELEPROMPTER ===
window.nextRadio = function() {
    if(window.radioAudio) { window.radioAudio.pause(); window.radioAudio = null; }
    window.currentRadioIdx = (window.currentRadioIdx + 1) % window.radioParagraphs.length;
    document.getElementById('radio-container').innerHTML = window.renderRadio();
};

window.prevRadio = function() {
    if(window.radioAudio) { window.radioAudio.pause(); window.radioAudio = null; }
    window.currentRadioIdx = (window.currentRadioIdx - 1 + window.radioParagraphs.length) % window.radioParagraphs.length;
    document.getElementById('radio-container').innerHTML = window.renderRadio();
};

window.playRadioModel = function(btn, audioFile) {
    if (window.radioAudio && window.radioAudio.src && !window.radioAudio.src.endsWith(audioFile)) {
         window.radioAudio.pause();
         window.radioAudio = null;
    }

    if (!window.radioAudio) {
        window.radioAudio = new Audio(audioFile);
        window.radioAudio.onended = function() {
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle; margin-left:8px;"><path d="M8 5v14l11-7z"/></svg> استمع لنموذج الأداء';
            btn.classList.remove('playing');
        };
    }

    if (btn.classList.contains('playing')) {
        window.radioAudio.pause();
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle; margin-left:8px;"><path d="M8 5v14l11-7z"/></svg> استمع لنموذج الأداء';
        btn.classList.remove('playing');
        return;
    }

    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle; margin-left:8px;"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> إيقاف النموذج';
    btn.classList.add('playing');
    window.radioAudio.play().catch(e => {
        alert("تأكد من وجود ملف " + audioFile + " في المجلد!");
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle; margin-left:8px;"><path d="M8 5v14l11-7z"/></svg> استمع لنموذج الأداء';
        btn.classList.remove('playing');
    });
}

window.startBroadcast = function(btn) {
    if(btn.classList.contains('live')) return;
    
    // Check Speech Recognition Support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("عذراً، متصفحك لا يدعم التعرف على الصوت. الرجاء استخدام متصفح Chrome.");
        return;
    }

    btn.classList.add('live');
    btn.innerHTML = '🛑 البث المباشر يعمل.. اقرأ عبر المايكروفون';
    btn.style.background = '#ef4444';
    
    const textContainer = document.getElementById('teleprompter');
    const originalText = textContainer.innerText;
    const words = originalText.split(' ');
    textContainer.innerHTML = '';
    
    words.forEach(w => {
        const span = document.createElement('span');
        span.innerText = w + ' ';
        span.style.transition = "all 0.3s";
        textContainer.appendChild(span);
    });
    
    const spans = textContainer.querySelectorAll('span');
    let idx = 0;
    spans.forEach(s => s.style.opacity = '0.3');
    
    let fullTranscript = '';
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript + ' ';
        }
        fullTranscript += currentTranscript;
    };
    
    try { recognition.start(); } catch(e) {}
    
    const timer = setInterval(() => {
        if(idx > 0) spans[idx-1].style.color = 'var(--text-main)';
        if(idx < spans.length) {
            spans[idx].style.opacity = '1';
            spans[idx].style.color = 'var(--primary)';
            spans[idx].style.fontWeight = 'bold';
            idx++;
        } else {
            clearInterval(timer);
            recognition.stop();
            btn.classList.remove('live');
            
            // Text verification based on key anchor words in the broadcast
            let matchCount = 0;
            const paragraph = window.radioParagraphs[window.currentRadioIdx];
            const anchorWords = paragraph.anchors;
            anchorWords.forEach(w => {
                 if(fullTranscript.includes(w)) matchCount++;
            });
            
            if (matchCount >= 2) {
                btn.innerHTML = '✅ انتهى البث! أداء إذاعي متقن جداً';
                btn.style.background = '#10b981'; // Green
            } else {
                btn.innerHTML = '❌ قراءة خاطئة أو لم تقرأ النص המكتوب، أعد المحاولة';
                btn.style.background = '#f97316'; // Orange
            }
            
            // Restore state after 5 seconds
            setTimeout(() => {
                textContainer.innerHTML = originalText;
                btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle; margin-left:8px;"><polygon points="5 3 19 12 5 21 5 3"/></svg> ابدأ البث الإذاعي بصوتك';
                btn.style.background = 'var(--primary)';
            }, 5000);
        }
    }, 1000); // Highlight next word every 1000ms
}

// ==========================================
// READING COMPREHENSION MODULE (الفهم القرائي)
// ==========================================

// --- Activity 1: نصوص من بلدي ---
window.readingAct1Texts = [
    {
        title: "نهر النيل",
        text: "نَهْرُ النِّيلِ هُوَ أَطْوَلُ أَنْهَارِ الْعَالَمِ، وَيُعَدُّ شِرْيَانَ الْحَيَاةِ فِي مِصْرَ. عَلَى ضِفَافِهِ قَامَتْ أَعْظَمُ الْحَضَارَاتِ الْإِنْسَانِيَّةِ، وَمِنْ مِيَاهِهِ يَرْوِي الْمِصْرِيُّونَ أَرَاضِيهِمُ الزِّرَاعِيَّةَ الْخَصْبَةَ. قَدِيماً، كَانَ الْمِصْرِيُّونَ الْقُدَمَاءُ يُقَدِّسُونَ النِّيلَ وَيَحْتَفِلُونَ بِفَيَضَانِهِ كُلَّ عَامٍ فِي عِيدٍ عُرِفَ بِـ 'وَفَاءِ النِّيلِ'. إِنَّ وَاجِبَنَا الْيَوْمَ هُوَ الْحِفَاظُ عَلَى مِيَاهِ النِّيلِ مِنْ كُلِّ تَلَوُّثٍ، وَتَرْشِيدُ اسْتِهْلَاكِ الْمِيَاهِ لِضَمَانِ اسْتِمْرَارِ الْخَيْرِ لِلْأَجْيَالِ الْقَادِمَةِ.",
        questions: [
            { q: "ما الفكرة الرئيسية للنص السابق؟", options: [{ text: "أهمية نهر النيل وضرورة المحافظة عليه.", correct: true }, { text: "تاريخ الفراعنة القدماء.", correct: false }, { text: "الزراعة في قارة إفريقيا.", correct: false }] },
            { q: "كيف كان المصريون القدماء يعبرون عن حبهم للنيل؟", options: [{ text: "ببناء الأهرامات على ضفافه.", correct: false }, { text: "بالاحتفال بفيضانه كل عام.", correct: true }, { text: "بالسفر عبر النيل إلى بلاد أخرى.", correct: false }] },
            { q: "كلمة 'شريان' في النص تعني:", options: [{ text: "طريق السفر", correct: false }, { text: "مصدر الحياة الأساسي", correct: true }, { text: "مكان الصيد", correct: false }] },
            { q: "ما هو واجبنا تجاه نهر النيل كما ذُكر في نهاية النص؟", options: [{ text: "بناء جسور جديدة فوقه.", correct: false }, { text: "الحفاظ عليه من التلوث وترشيد استهلاك مياهه.", correct: true }, { text: "السباحة فيه كل يوم.", correct: false }] },
            { q: "لماذا تُعد أراضي مصر الزراعية خصبة؟", options: [{ text: "لأنها تُروى من مياه النيل.", correct: true }, { text: "بسبب كثرة الأمطار.", correct: false }, { text: "لأنها أراضٍ صحراوية.", correct: false }] },
            { q: "ما هو اللقب الذي يُطلق على نهر النيل في مصر كما يُفهم من النص؟", options: [{ text: "بحر الرمال", correct: false }, { text: "شريان الحياة", correct: true }, { text: "الجبل العالي", correct: false }] },
            { q: "ماذا فعل المصريون القدماء تقديساً لنهر النيل؟", options: [{ text: "بنوا سدوداً ضخمة", correct: false }, { text: "أقاموا عيداً عرف بـ 'وفاء النيل'", correct: true }, { text: "منعوا الصيد فيه", correct: false }] },
            { q: "ما هي أطول أنهار العالم كما ورد في النص؟", options: [{ text: "نهر الأمازون", correct: false }, { text: "نهر النيل", correct: true }, { text: "نهر الفرات", correct: false }] },
            { q: "ما الهدف من ترشيد استهلاك مياه النيل؟", options: [{ text: "لضمان استمرار الخير للأجيال القادمة", correct: true }, { text: "لتصدير المياه للخارج", correct: false }, { text: "لبناء سفن أكبر", correct: false }] },
            { q: "أين قامت أعظم الحضارات الإنسانية حسب النص؟", options: [{ text: "في وسط الصحراء", correct: false }, { text: "في قمم الجبال", correct: false }, { text: "على ضفاف نهر النيل", correct: true }] }
        ]
    },
    {
        title: "أهرامات الجيزة",
        text: "تُعَدُّ أَهْرَامَاتُ الْجِيزَةِ مِنْ أَعْظَمِ عَجَائِبِ الْعَالَمِ الْقَدِيمِ، وَتَقِفُ شَامِخَةً شَاهِدَةً عَلَى عَبْقَرِيَّةِ الْمِصْرِيِّينَ الْقُدَمَاءِ فِي الْهَنْدَسَةِ وَالْبِنَاءِ. بُنِيَتْ هَذِهِ الْأَهْرَامَاتُ لِتَكُونَ مَقَابِرَ لِلْمُلُوكِ، وَأَكْبَرُهَا هُوَ هَرَمُ الْمَلِكِ 'خُوفُو' الَّذِي اسْتَغْرَقَ بِنَاؤُهُ عِشْرِينَ عَاماً وَالْآلَافَ مِنَ الْعُمَّالِ. إِنَّ تَصْمِيمَ الْأَهْرَامَاتِ وَتَوْجِيهَهَا نَحْوَ النُّجُومِ لَا يَزَالُ يُثِيرُ حَيْرَةَ الْعُلَمَاءِ حَتَّى الْيَوْمِ. لِذَلِكَ، يَأْتِي السُّيَّاحُ مِنْ كُلِّ بُقَاعِ الْأَرْضِ لِرُؤْيَةِ هَذَا الصَّرْحِ الْعَظِيمِ، مِمَّا يُدْعِمُ اقْتِصَادَنَا الْوَطَنِيَّ وَيَزِيدُ مِنْ دَخْلِ مِصْرَ السِّيَاحِيِّ.",
        questions: [
            { q: "ما الغرض الأساسي من بناء الأهرامات قديماً؟", options: [{ text: "لتكون مقابر للملوك.", correct: true }, { text: "لتكون حصوناً عسكرية.", correct: false }, { text: "لتكون مخازن للغلال.", correct: false }] },
            { q: "من هو الملك الذي بُني له الهرم الأكبر؟", options: [{ text: "خفرع", correct: false }, { text: "منكاورع", correct: false }, { text: "خوفو", correct: true }] },
            { q: "مرادف كلمة 'شامخة' في النص:", options: [{ text: "قديمة جداً", correct: false }, { text: "مرتفعة وعالية", correct: true }, { text: "جميلة ومزينة", correct: false }] },
            { q: "كيف تفيد الأهرامات مصر في العصر الحديث؟", options: [{ text: "تُستخدم في الزراعة.", correct: false }, { text: "تجذب السياح وتدعم الاقتصاد.", correct: true }, { text: "تُستخدم كمصانع.", correct: false }] },
            { q: "كم عاماً استغرق بناء الهرم الأكبر تقريباً؟", options: [{ text: "خمسة أعوام", correct: false }, { text: "عشرين عاماً", correct: true }, { text: "مائة عام", correct: false }] },
            { q: "ما الذي يثير حيرة العلماء حتى اليوم بشأن الأهرامات؟", options: [{ text: "تصميمها وتوجيهها نحو النجوم", correct: true }, { text: "ألوانها الزاهية", correct: false }, { text: "عدد العمال الذين بنوها", correct: false }] },
            { q: "الأهرامات تُعتبر من أعظم عجائب:", options: [{ text: "العالم الحديث", correct: false }, { text: "العالم القديم", correct: true }, { text: "العالم المستقبلي", correct: false }] },
            { q: "من الذين شاركوا في بناء هرم الملك خوفو؟", options: [{ text: "الآلاف من العمال", correct: true }, { text: "مئات المهندسين فقط", correct: false }, { text: "عشرة عمال فقط", correct: false }] },
            { q: "ما هي الدلالة التي تحملها الأهرامات الشامخة؟", options: [{ text: "ضعف المصريين القدماء", correct: false }, { text: "كثرة الحروب في العصر القديم", correct: false }, { text: "عبقرية المصريين القدماء في الهندسة والبناء", correct: true }] },
            { q: "ماذا يفعل السياح عند زيارة الأهرامات؟", options: [{ text: "يتسلقونها للوصول للقمة", correct: false }, { text: "يأتون لرؤية هذا الصرح العظيم", correct: true }, { text: "يزرعون حولها الأشجار", correct: false }] }
        ]
    },
    {
        title: "قناة السويس",
        text: "تُعْتَبَرُ قَنَاةُ السُّوَيْسِ مِنْ أَهَمِّ الْمَمَرَّاتِ الْمَائِيَّةِ فِي الْعَالَمِ، فَهِيَ تَرْبِطُ بَيْنَ الْبَحْرِ الْأَحْمَرِ وَالْبَحْرِ الْأَبْيَضِ الْمُتَوَسِّطِ، مِمَّا يُوَفِّرُ الْوَقْتَ وَالْجُهْدَ عَلَى السُّفُنِ التِّجَارِيَّةِ. حَفَرَ الْمِصْرِيُّونَ هَذِهِ الْقَنَاةَ بِجُهُودِهِمْ وَعَرَقِهِمْ قَبْلَ أَكْثَرَ مِنْ مِائَةٍ وَخَمْسِينَ عَاماً. وَحَدِيثاً، تَمَّ شَقُّ قَنَاةِ السُّوَيْسِ الْجَدِيدَةِ لِتَسْتَوْعِبَ عَدَداً أَكْبَرَ مِنَ السُّفُنِ الْعِمْلَاقَةِ فِي الِاتِّجَاهَيْنِ بِلَا تَوَقُّفٍ. إِنَّ هَذَا الشِّرْيَانَ الْمَائِيَّ لَيْسَ مُجَرَّدَ مَمَرٍّ تِجَارِيٍّ، بَلْ هُوَ رَمْزٌ لِإِرَادَةِ الْمِصْرِيِّينَ وَقُدْرَتِهِمْ عَلَى قَهْرِ الصِّعَابِ.",
        questions: [
            { q: "ما البحران اللذان تربط بينهما قناة السويس؟", options: [{ text: "البحر الأحمر والبحر الأسود", correct: false }, { text: "البحر الأحمر والبحر الأبيض المتوسط", correct: true }, { text: "البحر الأبيض المتوسط والمحيط الأطلسي", correct: false }] },
            { q: "الفائدة الرئيسية لقناة السويس للسفن التجارية هي:", options: [{ text: "توفير المياه العذبة", correct: false }, { text: "توفير الوقت والجهد في السفر", correct: true }, { text: "توفير الأسماك", correct: false }] },
            { q: "ما الهدف من حفر قناة السويس الجديدة؟", options: [{ text: "استيعاب عدد أكبر من السفن في الاتجاهين", correct: true }, { text: "تربية الأسماك النادرة", correct: false }, { text: "تحلية مياه البحر", correct: false }] },
            { q: "مضاد كلمة 'العملاقة' في النص:", options: [{ text: "السريعة", correct: false }, { text: "البطيئة", correct: false }, { text: "الضئيلة أو الصغيرة", correct: true }] },
            { q: "قناة السويس في النص تُعد رمزاً لـ:", options: [{ text: "الجمال الطبيعي", correct: false }, { text: "إرادة المصريين وقدرتهم على قهر الصعاب", correct: true }, { text: "التبادل الثقافي", correct: false }] },
            { q: "متى حفر المصريون قناة السويس تقريباً؟", options: [{ text: "قبل ألف عام", correct: false }, { text: "قبل أكثر من مائة وخمسين عاماً", correct: true }, { text: "في العام الماضي", correct: false }] },
            { q: "كيف تم شق قناة السويس القديمة؟", options: [{ text: "بواسطة آلات حديثة فقط", correct: false }, { text: "بمساعدة دول مجاورة", correct: false }, { text: "بجهود المصريين وعرقهم", correct: true }] },
            { q: "ما الذي توفره قناة السويس للسفن بالإضافة إلى الوقت؟", options: [{ text: "الجهد", correct: true }, { text: "الطعام", correct: false }, { text: "الوقود المجاني", correct: false }] },
            { q: "تعتبر قناة السويس من أهم الممرات:", options: [{ text: "الجبلية في العالم", correct: false }, { text: "المائية في العالم", correct: true }, { text: "الصحراوية في العالم", correct: false }] },
            { q: "ماذا تتيح قناة السويس الجديدة للسفن العملاقة؟", options: [{ text: "التوقف لفترات طويلة", correct: false }, { text: "تفريغ البضائع داخل القناة", correct: false }, { text: "المرور في الاتجاهين بلا توقف", correct: true }] }
        ]
    }
];

window.currentReadingTextIdx = 0;
window.currentReadingQ = 0;
window.readingScore = 0;

window.renderReadingAct1 = function(isReset = true) {
    if (isReset) {
        window.currentReadingTextIdx = 0;
    }
    
    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">نصوص من بلدي</h2>
            <p class="activity-desc" style="text-align:center;">اختر النص واقرأه بتمعن، ثم أجب عن الأسئلة التي تليه.</p>
            
            ${renderReadingTextSelector()}
            
            <div id="reading-content-container">
                ${renderReadingTextContent()}
            </div>
        </div>
    `;
};

window.renderReadingTextSelector = function() {
    let html = `<div style="display: flex; justify-content: center; gap: 10px; margin-bottom: 2rem; flex-wrap: wrap;">`;
    window.readingAct1Texts.forEach((t, idx) => {
        let activeStyle = idx === window.currentReadingTextIdx ? `background: var(--primary); color: white;` : `background: var(--surface); color: var(--text-main);`;
        html += `<button onclick="selectReadingText(${idx})" style="${activeStyle} border: 2px solid var(--primary); padding: 0.5rem 1rem; border-radius: 20px; font-family: 'Tajawal'; font-weight: bold; font-size: 1.1rem; cursor: pointer; transition: all 0.3s;">${t.title}</button>`;
    });
    html += `</div>`;
    return html;
};

window.selectReadingText = function(idx) {
    window.currentReadingTextIdx = idx;
    const container = document.getElementById('reading-activity-container');
    if (container) {
        // Re-render the activity without resetting the idx
        const backBtn = container.querySelector('.btn-back').outerHTML;
        container.innerHTML = backBtn + window.renderReadingAct1(false);
    }
};

window.renderReadingTextContent = function() {
    window.currentReadingQ = 0;
    window.readingScore = 0;
    const data = window.readingAct1Texts[window.currentReadingTextIdx];
    
    return `
        <div style="background: var(--background); padding: 1.5rem; border-radius: var(--radius); border-right: 4px solid var(--primary); margin-bottom: 2rem; font-size: 1.3rem; line-height: 2; text-align: justify; color: var(--text-main);">
            ${data.text}
        </div>
        <div id="reading-quiz-container">
            ${renderReadingQuestion()}
        </div>
    `;
};

window.renderReadingQuestion = function() {
    const data = window.readingAct1Texts[window.currentReadingTextIdx];
    if (window.currentReadingQ >= data.questions.length) {
        return `
            <div style="text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius);">
                <h3 style="color: var(--primary); margin-bottom: 1rem;">أكملت دراسة هذا النص بنجاح! 🎉</h3>
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">لقد أجبت بشكل صحيح على ${window.readingScore} من أصل ${data.questions.length} أسئلة.</p>
                <button class="option-btn" style="background: var(--primary); color: white; display: inline-block; border: none; padding: 0.5rem 1rem;" onclick="selectReadingText(${window.currentReadingTextIdx})">إعادة الاختبار للتركيز</button>
            </div>
        `;
    }

    const qData = data.questions[window.currentReadingQ];
    const totalQ = data.questions.length;
    const currentQ = window.currentReadingQ;
    const progressPercent = ((currentQ) / totalQ) * 100;
    
    let html = `
        <div style="background: var(--surface); padding: 1.5rem; border-radius: var(--radius);">
            <div style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-muted); font-family: 'Tajawal', sans-serif; font-weight: bold;">
                    <span>السؤال ${currentQ + 1} من ${totalQ}</span>
                    <span>${Math.round(progressPercent)}%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--background); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${progressPercent}%; height: 100%; background: var(--primary); transition: width 0.3s ease;"></div>
                </div>
            </div>
            <h4 style="margin-bottom: 1.5rem; color: var(--text-main); font-size: 1.2rem;">${qData.q}</h4>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
    `;

    qData.options.forEach((opt, idx) => {
        html += `<button class="option-btn" onclick="checkReadingAnswer(this, ${opt.correct})" style="text-align: right; padding: 1rem; border: 2px solid var(--border); border-radius: var(--radius); background: transparent; cursor: pointer; font-family: 'Cairo', sans-serif; font-size: 1.1rem; color: var(--text-main); transition: all 0.3s ease;">${opt.text}</button>`;
    });

    html += `
            </div>
            <div id="reading-next-btn-container" style="text-align: left; margin-top: 1.5rem; display: none;">
                <button class="option-btn" style="background: var(--primary); color: white; display: inline-block; border: none; padding: 0.5rem 1rem;" onclick="nextReadingQuestion()">السؤال التالي ▶</button>
            </div>
        </div>
    `;
    
    return html;
};

window.checkReadingAnswer = function(btn, isCorrect) {
    if(isCorrect) {
        btn.style.background = 'rgba(16, 185, 129, 0.1)';
        btn.style.borderColor = '#10b981';
        btn.innerHTML += ' <span style="float: left; color: #10b981;">✔️ إجابة صحيحة</span>';
        window.readingScore++;
    } else {
        btn.style.background = 'rgba(239, 68, 68, 0.1)';
        btn.style.borderColor = '#ef4444';
        btn.innerHTML += ' <span style="float: left; color: #ef4444;">❌ إجابة خاطئة</span>';
    }
    
    const siblings = btn.parentElement.querySelectorAll('button');
    siblings.forEach(s => s.style.pointerEvents = 'none');
    
    document.getElementById('reading-next-btn-container').style.display = 'block';
};

window.nextReadingQuestion = function() {
    window.currentReadingQ++;
    document.getElementById('reading-quiz-container').innerHTML = renderReadingQuestion();
};

// --- Activity 2: صائد المعاني ---
window.readingAct2Texts = [
    {
        title: "الصداقة",
        text: "تعتبر الصداقة كنزاً <span style='color:var(--primary); font-weight:bold;'>ثميناً</span> في حياة الإنسان. الصديق الحقيقي يقف بجانب صديقه في أوقات <span style='color:var(--primary); font-weight:bold;'>الشدة</span>، ولا <span style='color:var(--primary); font-weight:bold;'>يبخل</span> عليه بالنصيحة الصادقة.",
        questions: [
            { word: "ثميناً", type: "مرادف", correct: "غالياً", options: ["رخيصاً", "غالياً", "طويلاً"] },
            { word: "الشدة", type: "مضاد", correct: "الرخاء", options: ["الرخاء", "الضيق", "الفرح"] },
            { word: "يبخل", type: "مرادف", correct: "يضن / يمسك", options: ["يعطي", "يكرم", "يضن / يمسك"] }
        ]
    },
    {
        title: "العمل والنجاح",
        text: "العمل الجاد هو مفتاح <span style='color:var(--primary); font-weight:bold;'>التفوق</span>. يجب على الإنسان أن <span style='color:var(--primary); font-weight:bold;'>يثابر</span> ولا يستسلم لليأس حتى <span style='color:var(--primary); font-weight:bold;'>يبلغ</span> أهدافه العظيمة.",
        questions: [
            { word: "التفوق", type: "مرادف", correct: "النجاح", options: ["الفشل", "النجاح", "الكسل"] },
            { word: "يثابر", type: "مرادف", correct: "يواظب", options: ["يواظب", "ينقطع", "يتكاسل"] },
            { word: "يبلغ", type: "مرادف", correct: "يصل إلى", options: ["يترك", "يبتعد", "يصل إلى"] }
        ]
    },
    {
        title: "حب الوطن",
        text: "الوطن هو المكان الذي <span style='color:var(--primary); font-weight:bold;'>نشأنا</span> فيه، وحبه <span style='color:var(--primary); font-weight:bold;'>مغروس</span> في قلوبنا. لذلك نضحي بأرواحنا لكي يبقى <span style='color:var(--primary); font-weight:bold;'>شامخاً</span> بين الأمم.",
        questions: [
            { word: "نشأنا", type: "مرادف", correct: "تربينا", options: ["سافرنا", "تربينا", "عملنا"] },
            { word: "مغروس", type: "مرادف", correct: "ثابت", options: ["زائل", "ثابت", "مؤقت"] },
            { word: "شامخاً", type: "مضاد", correct: "ذليلاً", options: ["ذليلاً", "عظيماً", "مرتفعاً"] }
        ]
    },
    {
        title: "أهمية الوقت",
        text: "الوقت كالسيف إن لم تقطعه قطعك، فهو <span style='color:var(--primary); font-weight:bold;'>يمضي</span> سريعاً. العاقل هو من <span style='color:var(--primary); font-weight:bold;'>يغتنم</span> أوقات فراغه في أعمال مفيدة، ولا <span style='color:var(--primary); font-weight:bold;'>يهدر</span> ساعاته فيما لا ينفع.",
        questions: [
            { word: "يمضي", type: "مرادف", correct: "يمر", options: ["يتوقف", "يمر", "يعود"] },
            { word: "يغتنم", type: "مرادف", correct: "يستفيد من", options: ["يترك", "يضيع", "يستفيد من"] },
            { word: "يهدر", type: "مضاد", correct: "يحفظ", options: ["يضيع", "يحفظ", "ينفق"] }
        ]
    },
    {
        title: "الأخلاق الكريمة",
        text: "الأخلاق الحسنة <span style='color:var(--primary); font-weight:bold;'>تزين</span> صاحبها وتجعله <span style='color:var(--primary); font-weight:bold;'>محبوباً</span> بين الناس. ومن أعظم الأخلاق الصدق الذي <span style='color:var(--primary); font-weight:bold;'>ينجي</span> صاحبه من المهالك.",
        questions: [
            { word: "تزين", type: "مرادف", correct: "تُجمّل", options: ["تُقبّح", "تُجمّل", "تُخفي"] },
            { word: "محبوباً", type: "مضاد", correct: "مكروهاً", options: ["معروفاً", "مكروهاً", "مشهوراً"] },
            { word: "ينجي", type: "مرادف", correct: "ينقذ", options: ["يهلك", "يغرق", "ينقذ"] }
        ]
    },
    {
        title: "طلب العلم",
        text: "إن العلم <span style='color:var(--primary); font-weight:bold;'>يرفع</span> شأن الأمم وينير دروب الحياة. يجب على الطالب أن يكون <span style='color:var(--primary); font-weight:bold;'>شغوفاً</span> بالمعرفة، وأن يتحلى بـ <span style='color:var(--primary); font-weight:bold;'>التواضع</span> أمام معلميه.",
        questions: [
            { word: "يرفع", type: "مضاد", correct: "يخفض", options: ["يخفض", "يزيد", "يعلي"] },
            { word: "شغوفاً", type: "مرادف", correct: "محباً بشدة", options: ["كارهاً", "محباً بشدة", "جاهلاً"] },
            { word: "التواضع", type: "مضاد", correct: "التكبر", options: ["التكبر", "الاحترام", "الصدق"] }
        ]
    }
];

window.currentAct2TextIdx = 0;
window.currentAct2Q = 0;
window.act2Score = 0;

window.renderReadingAct2 = function(isReset = true) {
    if (isReset) {
        window.currentAct2TextIdx = 0;
    }
    
    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">صائد المعاني</h2>
            <p class="activity-desc" style="text-align:center;">اختر الفقرة واكتشف مرادف أو مضاد الكلمات الملونة.</p>
            
            ${renderAct2TextSelector()}
            
            <div id="act2-content-container">
                ${renderAct2TextContent()}
            </div>
        </div>
    `;
};

window.renderAct2TextSelector = function() {
    let html = `<div style="display: flex; justify-content: center; gap: 10px; margin-bottom: 2rem; flex-wrap: wrap;">`;
    window.readingAct2Texts.forEach((t, idx) => {
        let activeStyle = idx === window.currentAct2TextIdx ? `background: var(--primary); color: white;` : `background: var(--surface); color: var(--text-main);`;
        html += `<button onclick="selectAct2Text(${idx})" style="${activeStyle} border: 2px solid var(--primary); padding: 0.5rem 1rem; border-radius: 20px; font-family: 'Tajawal'; font-weight: bold; font-size: 1.1rem; cursor: pointer; transition: all 0.3s;">${t.title}</button>`;
    });
    html += `</div>`;
    return html;
};

window.selectAct2Text = function(idx) {
    window.currentAct2TextIdx = idx;
    const container = document.getElementById('reading-activity-container');
    if (container) {
        const backBtn = container.querySelector('.btn-back').outerHTML;
        container.innerHTML = backBtn + window.renderReadingAct2(false);
    }
};

window.renderAct2TextContent = function() {
    window.currentAct2Q = 0;
    window.act2Score = 0;
    const data = window.readingAct2Texts[window.currentAct2TextIdx];
    
    return `
        <div style="background: var(--background); padding: 1.5rem; border-radius: var(--radius); border-right: 4px solid var(--primary); margin-bottom: 2rem; font-size: 1.3rem; line-height: 2; text-align: center; color: var(--text-main);">
            ${data.text}
        </div>
        <div id="act2-quiz-container">
            ${renderAct2Question()}
        </div>
    `;
};

window.renderAct2Question = function() {
    const data = window.readingAct2Texts[window.currentAct2TextIdx];
    if (window.currentAct2Q >= data.questions.length) {
        return `
            <div style="text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius);">
                <h3 style="color: var(--primary); margin-bottom: 1rem;">أحسنت يا صائد المعاني! 🎯</h3>
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">نتيجتك: ${window.act2Score} من ${data.questions.length}</p>
                <button class="option-btn" style="background: var(--primary); color: white; display: inline-block; border: none; padding: 0.5rem 1rem;" onclick="selectAct2Text(${window.currentAct2TextIdx})">إعادة الاختبار للتركيز</button>
            </div>
        `;
    }

    const qData = data.questions[window.currentAct2Q];
    const totalQ = data.questions.length;
    const currentQ = window.currentAct2Q;
    const progressPercent = ((currentQ) / totalQ) * 100;
    
    let html = `
        <div style="background: var(--surface); padding: 1.5rem; border-radius: var(--radius); text-align: center;">
            <div style="margin-bottom: 1.5rem; text-align: right;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-muted); font-family: 'Tajawal', sans-serif; font-weight: bold;">
                    <span>السؤال ${currentQ + 1} من ${totalQ}</span>
                    <span>${Math.round(progressPercent)}%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--background); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${progressPercent}%; height: 100%; background: var(--primary); transition: width 0.3s ease;"></div>
                </div>
            </div>
            <h4 style="margin-bottom: 1.5rem; color: var(--text-main); font-size: 1.2rem;">ما هو <span style="color:var(--primary); font-weight:bold;">${qData.type}</span> كلمة "${qData.word}"؟</h4>
            <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
    `;

    qData.options.forEach(opt => {
        let isCorrect = (opt === qData.correct);
        html += `<button class="option-btn" onclick="checkAct2Answer(this, ${isCorrect})" style="padding: 1rem 2rem; border: 2px solid var(--border); border-radius: 30px; background: transparent; cursor: pointer; font-family: 'Cairo', sans-serif; font-size: 1.1rem; color: var(--text-main); transition: all 0.3s ease; flex: 1; min-width: 150px; max-width: 200px;">${opt}</button>`;
    });

    html += `
            </div>
            <div id="act2-next-btn-container" style="text-align: center; margin-top: 2rem; display: none;">
                <button class="option-btn" style="background: var(--primary); color: white; display: inline-block; border: none; padding: 0.5rem 2rem; border-radius: 30px;" onclick="nextAct2Question()">الكلمة التالية ▶</button>
            </div>
        </div>
    `;
    
    return html;
};

window.checkAct2Answer = function(btn, isCorrect) {
    if(isCorrect) {
        btn.style.background = '#10b981';
        btn.style.borderColor = '#10b981';
        btn.style.color = 'white';
        window.act2Score++;
    } else {
        btn.style.background = '#ef4444';
        btn.style.borderColor = '#ef4444';
        btn.style.color = 'white';
    }
    
    const siblings = btn.parentElement.querySelectorAll('button');
    siblings.forEach(s => s.style.pointerEvents = 'none');
    
    document.getElementById('act2-next-btn-container').style.display = 'block';
};

window.nextAct2Question = function() {
    window.currentAct2Q++;
    document.getElementById('act2-quiz-container').innerHTML = renderAct2Question();
};

// --- Activity 3: قطار الأحداث ---
window.readingAct3Stories = [
    {
        title: "قصة المزارع",
        sentences: [
            { id: 1, text: "حصد المزارع المحصول وباعه في السوق." },
            { id: 2, text: "حرث المزارع أرضه في الصباح الباكر." },
            { id: 3, text: "سقى المزارع الزرع بالماء النقي." },
            { id: 4, text: "بذر المزارع البذور في التربة الخصبة." }
        ],
        correctOrder: [2, 4, 3, 1] // حرث -> بذر -> سقى -> حصد
    },
    {
        title: "رحلة قطرة الماء",
        sentences: [
            { id: 1, text: "سقطت قطرة الماء مع المطر على الأرض." },
            { id: 2, text: "تبخرت مياه البحر بفعل حرارة الشمس القوية." },
            { id: 3, text: "جرت القطرة في النهر حتى عادت إلى البحر." },
            { id: 4, text: "تجمعت الأبخرة في السماء لتشكل سحابة كثيفة." }
        ],
        correctOrder: [2, 4, 1, 3] // تبخر -> سحابة -> هطول -> نهر
    },
    {
        title: "دورة حياة الفراشة",
        sentences: [
            { id: 1, text: "خرجت يرقة صغيرة وبدأت تأكل أوراق الشجر." },
            { id: 2, text: "وضعت الفراشة الأم بيوضها على ورقة خضراء." },
            { id: 3, text: "انشقت الشرنقة وخرجت منها فراشة جميلة الألوان." },
            { id: 4, text: "لفت اليرقة نفسها في شرنقة لتستريح وتنمو." }
        ],
        correctOrder: [2, 1, 4, 3] // بيضة -> يرقة -> شرنقة -> فراشة
    },
    {
        title: "صناعة الخبز",
        sentences: [
            { id: 1, text: "طحن الخباز القمح ليحوله إلى دقيق ناعم." },
            { id: 2, text: "زرع الفلاح حبوب القمح في الحقل واعتنى بها." },
            { id: 3, text: "أخرج الخباز الخبز الساخن واللذيذ للزبائن." },
            { id: 4, text: "عجن الدقيق بالماء والخميرة وأدخله الفرن." }
        ],
        correctOrder: [2, 1, 4, 3] // زراعة -> طحن -> عجن -> خبز
    },
    {
        title: "الرحلة العائلية",
        sentences: [
            { id: 1, text: "استمتعت العائلة باللعب وتناول وجبة الغداء معاً." },
            { id: 2, text: "وصلت العائلة إلى المنتزه واختاروا مكاناً مظللاً." },
            { id: 3, text: "جهزت الأم سلال الطعام والشراب في الصباح." },
            { id: 4, text: "ركب الجميع في السيارة وانطلقوا في سعادة." }
        ],
        correctOrder: [3, 4, 2, 1] // تجهيز -> ركوب -> وصول -> لعب
    },
    {
        title: "بناء المنزل",
        sentences: [
            { id: 1, text: "تم طلاء الجدران وتجهيز الغرف للسكن." },
            { id: 2, text: "حفر العمال الأرض لوضع أساسات قوية." },
            { id: 3, text: "أتم العمال بناء السقف ووضعوا النوافذ والأبواب." },
            { id: 4, text: "بدأ البناؤون برفع الجدران باستخدام الطوب." }
        ],
        correctOrder: [2, 4, 3, 1] // حفر -> جدران -> سقف -> تشطيب
    }
];

window.currentAct3StoryIdx = 0;
window.act3Available = [];
window.act3Dropped = [];

window.renderReadingAct3 = function(isReset = true) {
    if (isReset) {
        window.currentAct3StoryIdx = 0;
    }
    const data = window.readingAct3Stories[window.currentAct3StoryIdx];
    window.act3Available = [...data.sentences].sort(() => Math.random() - 0.5);
    window.act3Dropped = [];
    
    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">قطار الأحداث</h2>
            <p class="activity-desc" style="text-align:center;">اختر القصة، ثم اسحب الأحداث من القائمة اليمنى وأدرجها في الصندوق الأيسر لتكوين القصة.</p>
            
            ${renderAct3StorySelector()}
            
            <div id="act3-main-container">
                ${renderAct3Content()}
            </div>
        </div>
    `;
};

window.renderAct3StorySelector = function() {
    let html = `<div style="display: flex; justify-content: center; gap: 10px; margin-bottom: 2rem; flex-wrap: wrap;">`;
    window.readingAct3Stories.forEach((s, idx) => {
        let activeStyle = idx === window.currentAct3StoryIdx ? `background: var(--primary); color: white;` : `background: var(--surface); color: var(--text-main);`;
        html += `<button onclick="selectAct3Story(${idx})" style="${activeStyle} border: 2px solid var(--primary); padding: 0.5rem 1rem; border-radius: 20px; font-family: 'Tajawal'; font-weight: bold; font-size: 1.1rem; cursor: pointer; transition: all 0.3s;">${s.title}</button>`;
    });
    html += `</div>`;
    return html;
};

window.selectAct3Story = function(idx) {
    window.currentAct3StoryIdx = idx;
    const container = document.getElementById('reading-activity-container');
    if (container) {
        const backBtn = container.querySelector('.btn-back').outerHTML;
        container.innerHTML = backBtn + window.renderReadingAct3(false);
    }
};

window.renderAct3Content = function() {
    return `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 2rem;">
                <!-- Right Box: Available Sentences -->
                <div style="background: var(--surface); border: 2px dashed var(--border); border-radius: var(--radius); padding: 1.5rem; min-height: 300px;" 
                     ondragover="allowDropAct3(event)" ondrop="dropToAvailableAct3(event)">
                    <h4 style="text-align: center; margin-bottom: 1.5rem; color: var(--text-muted); font-size: 1.2rem;">الأحداث المتاحة</h4>
                    <div id="act3-available-container" style="display: flex; flex-direction: column; gap: 1rem;">
                        ${renderAct3Available()}
                    </div>
                </div>
                <!-- Left Box: Drop Zone Container -->
                <div style="background: var(--surface); border: 2px dashed var(--primary); border-radius: var(--radius); padding: 1.5rem; min-height: 300px;"
                     ondragover="allowDropAct3(event)" ondrop="dropToSequenceAct3(event)">
                    <h4 style="text-align: center; margin-bottom: 1.5rem; color: var(--primary); font-size: 1.2rem;">صندوق الترتيب</h4>
                    <div id="act3-sequence-container" style="display: flex; flex-direction: column; gap: 1rem;">
                        ${renderAct3Dropped()}
                    </div>
                </div>
            </div>
            
            <div style="text-align: center;">
                <button class="option-btn" style="background: var(--primary); color: white; border: none; padding: 1rem 2rem; font-size: 1.2rem;" onclick="checkAct3Sequence()">تحقق من الترتيب</button>
                <button class="option-btn" style="background: var(--border); color: var(--text-main); border: none; padding: 1rem 2rem; font-size: 1.2rem; margin-right: 10px;" onclick="selectAct3Story(${window.currentAct3StoryIdx})">إعادة المحاولة</button>
                <div id="act3-feedback" style="margin-top: 1.5rem; font-weight: bold; font-size: 1.2rem;"></div>
            </div>
    `;
};

window.allowDropAct3 = function(ev) {
    ev.preventDefault();
};

window.dragAct3 = function(ev) {
    ev.dataTransfer.setData("text", ev.currentTarget.id);
};

window.dropToAvailableAct3 = function(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    if(!data || !data.startsWith('act3-item-')) return;
    const itemId = parseInt(data.replace('act3-item-', ''));
    
    const itemIdx = window.act3Dropped.findIndex(i => i.id === itemId);
    if(itemIdx !== -1) {
        const item = window.act3Dropped.splice(itemIdx, 1)[0];
        window.act3Available.push(item);
        document.getElementById('act3-available-container').innerHTML = renderAct3Available();
        document.getElementById('act3-sequence-container').innerHTML = renderAct3Dropped();
    }
};

window.dropToSequenceAct3 = function(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    if(!data || !data.startsWith('act3-item-')) return;
    const itemId = parseInt(data.replace('act3-item-', ''));
    
    const itemIdx = window.act3Available.findIndex(i => i.id === itemId);
    if(itemIdx !== -1) {
        const item = window.act3Available.splice(itemIdx, 1)[0];
        window.act3Dropped.push(item);
        document.getElementById('act3-available-container').innerHTML = renderAct3Available();
        document.getElementById('act3-sequence-container').innerHTML = renderAct3Dropped();
    } else {
        const dropIdx = window.act3Dropped.findIndex(i => i.id === itemId);
        if(dropIdx !== -1) {
            const item = window.act3Dropped.splice(dropIdx, 1)[0];
            window.act3Dropped.push(item);
            document.getElementById('act3-sequence-container').innerHTML = renderAct3Dropped();
        }
    }
};

window.renderAct3Available = function() {
    if(window.act3Available.length === 0) {
        return `<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">تم سحب جميع الأحداث.</p>`;
    }
    return window.act3Available.map(item => `
        <div id="act3-item-${item.id}" draggable="true" ondragstart="dragAct3(event)" style="background: var(--background); padding: 1rem; border-radius: var(--radius); border: 1px solid var(--border); cursor: grab; font-family: 'Cairo'; font-size: 1.1rem; color: var(--text-main); display: flex; align-items: center; gap: 10px; transition: transform 0.2s;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
            ${item.text}
        </div>
    `).join('');
};

window.renderAct3Dropped = function() {
    if(window.act3Dropped.length === 0) {
        return `<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">اسحب الأحداث هنا...</p>`;
    }
    return window.act3Dropped.map((item, index) => `
        <div id="act3-item-${item.id}" draggable="true" ondragstart="dragAct3(event)" style="background: var(--background); padding: 1rem; border-radius: var(--radius); border: 1px solid var(--primary); cursor: grab; font-family: 'Cairo'; font-size: 1.1rem; color: var(--primary); font-weight: bold; display: flex; align-items: center; gap: 10px;">
            <span style="background: var(--primary); color: white; border-radius: 50%; width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; flex-shrink: 0;">${index + 1}</span>
            ${item.text}
        </div>
    `).join('');
};

window.checkAct3Sequence = function() {
    const data = window.readingAct3Stories[window.currentAct3StoryIdx];
    const feedbackEl = document.getElementById('act3-feedback');
    if (window.act3Dropped.length !== data.sentences.length) {
        feedbackEl.innerHTML = '<span style="color: #f59e0b;">الرجاء سحب وإدراج جميع الأحداث أولاً!</span>';
        return;
    }
    
    const isCorrect = window.act3Dropped.every((item, idx) => item.id === data.correctOrder[idx]);
    
    if (isCorrect) {
        feedbackEl.innerHTML = '<span style="color: #10b981;">🎉 ممتاز! الترتيب صحيح، لقد كونت قصة مترابطة.</span>';
    } else {
        feedbackEl.innerHTML = '<span style="color: #ef4444;">❌ الترتيب خاطئ. حاول سحب الأحداث وإعادة ترتيبها بالتسلسل المنطقي.</span>';
    }
};

// --- Activity 4: المحقق اللغوي ---
window.readingAct4Sentences = [
    {
        target: "استخرج من الجملة: فاعلاً مرفوعاً بالضمة",
        sentence: [
            { text: "قَرَأَ", isTarget: false },
            { text: "الطَّالِبُ", isTarget: true }, // فاعل
            { text: "الْمُجْتَهِدُ", isTarget: false }, // نعت
            { text: "كِتَاباً", isTarget: false }, // مفعول به
            { text: "مُفِيداً", isTarget: false } // نعت
        ]
    },
    {
        target: "استخرج من الجملة: مفعولاً به منصوباً بالفتحة",
        sentence: [
            { text: "يَشْرَبُ", isTarget: false },
            { text: "الْوَلَدُ", isTarget: false },
            { text: "اللَّبَنَ", isTarget: true }, // مفعول به
            { text: "كُلَّ", isTarget: false },
            { text: "صَبَاحٍ", isTarget: false }
        ]
    },
    {
        target: "استخرج من الجملة: اسماً مجروراً بالكسرة",
        sentence: [
            { text: "تُحَلِّقُ", isTarget: false },
            { text: "الطُّيُورُ", isTarget: false },
            { text: "فِي", isTarget: false },
            { text: "السَّمَاءِ", isTarget: true }, // اسم مجرور
            { text: "الصَّافِيَةِ", isTarget: false }
        ]
    },
    {
        target: "استخرج من الجملة: خبراً مرفوعاً",
        sentence: [
            { text: "الشَّجَرَةُ", isTarget: false },
            { text: "الْمُثْمِرَةُ", isTarget: false },
            { text: "عَالِيَةٌ", isTarget: true }, // خبر
            { text: "جِدّاً", isTarget: false }
        ]
    },
    {
        target: "استخرج من الجملة: مبتدأ مرفوعاً",
        sentence: [
            { text: "الْعِلْمُ", isTarget: true }, // مبتدأ
            { text: "نُورٌ", isTarget: false },
            { text: "يُضِيءُ", isTarget: false },
            { text: "طَرِيقَ", isTarget: false },
            { text: "النَّجَاحِ", isTarget: false }
        ]
    }
];

window.currentAct4Idx = 0;
window.act4Score = 0;

window.renderReadingAct4 = function() {
    window.currentAct4Idx = 0;
    window.act4Score = 0;
    return renderAct4Content();
};

window.renderAct4Content = function() {
    if (window.currentAct4Idx >= window.readingAct4Sentences.length) {
        return `
            <div class="activity-wrapper">
                <h2 class="activity-title" style="text-align:center;">المحقق اللغوي</h2>
                <div style="text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius);">
                    <h3 style="color: var(--primary); margin-bottom: 1rem;">أحسنت أيها المحقق! 🕵️‍♂️🎉</h3>
                    <p style="font-size: 1.2rem; margin-bottom: 1rem;">لقد نجحت في استخراج ${window.act4Score} ظواهر لغوية صحيحة من أصل ${window.readingAct4Sentences.length}.</p>
                    <button class="option-btn" style="background: var(--primary); color: white; display: inline-block; border: none; padding: 0.5rem 1rem;" onclick="openActivity('reading-act-4')">إعادة اللعب</button>
                </div>
            </div>
        `;
    }

    const currentData = window.readingAct4Sentences[window.currentAct4Idx];
    const totalQ = window.readingAct4Sentences.length;
    const currentQ = window.currentAct4Idx;
    const progressPercent = ((currentQ) / totalQ) * 100;

    return `
        <div class="activity-wrapper">
            <h2 class="activity-title" style="text-align:center;">المحقق اللغوي</h2>
            <div style="margin-bottom: 1.5rem; text-align: right; background: var(--surface); padding: 1rem; border-radius: var(--radius);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.95rem; color: var(--text-muted); font-family: 'Tajawal', sans-serif; font-weight: bold;">
                    <span>السؤال ${currentQ + 1} من ${totalQ}</span>
                    <span>${Math.round(progressPercent)}%</span>
                </div>
                <div style="width: 100%; height: 8px; background: var(--background); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${progressPercent}%; height: 100%; background: var(--primary); transition: width 0.3s ease;"></div>
                </div>
            </div>
            <p class="activity-desc" style="text-align:center; color: var(--primary); font-size: 1.4rem; font-weight: bold; background: var(--surface); padding: 1rem; border-radius: 8px;">${currentData.target}</p>
            
            <div style="background: var(--background); padding: 3rem 1.5rem; border-radius: var(--radius); text-align: center; margin-bottom: 2rem;">
                <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 10px;" id="act4-words-container">
                    ${renderAct4Words()}
                </div>
            </div>
            
            <div id="act4-next-btn-container" style="text-align: center; margin-bottom: 1rem; display: none;">
                 <button class="option-btn" style="background: var(--primary); color: white; border: none; padding: 0.5rem 1.5rem;" onclick="nextAct4Sentence()">الجملة التالية ▶</button>
            </div>
            <div id="act4-feedback" style="text-align: center; font-weight: bold; font-size: 1.3rem; min-height: 2rem;"></div>
        </div>
    `;
};

window.renderAct4Words = function() {
    let html = '';
    const currentData = window.readingAct4Sentences[window.currentAct4Idx];
    currentData.sentence.forEach((word, idx) => {
        html += `<span class="act4-word" onclick="checkAct4Answer(this, ${word.isTarget})" style="font-size: 1.8rem; font-family: 'Tajawal', sans-serif; cursor: pointer; padding: 10px 15px; border-radius: 8px; transition: all 0.2s; background: var(--surface); box-shadow: 0 2px 5px rgba(0,0,0,0.05); user-select: none;">${word.text}</span>`;
    });
    return html;
};

window.checkAct4Answer = function(element, isTarget) {
    const feedbackEl = document.getElementById('act4-feedback');
    // Disable all words after click
    document.querySelectorAll('.act4-word').forEach(el => {
        el.style.pointerEvents = 'none';
        if (el !== element) {
            el.style.opacity = '0.5';
        }
    });

    if (isTarget) {
        element.style.background = '#10b981';
        element.style.color = 'white';
        feedbackEl.innerHTML = '<span style="color: #10b981;">✔️ رائع! إجابة صحيحة أيها المحقق.</span>';
        window.act4Score++;
    } else {
        element.style.background = '#ef4444';
        element.style.color = 'white';
        feedbackEl.innerHTML = '<span style="color: #ef4444;">❌ إجابة خاطئة، حاول أن تدقق أكثر المرة القادمة.</span>';
        
        // Highlight correct one
        document.querySelectorAll('.act4-word').forEach(el => {
            if(el.getAttribute('onclick').includes('true')) {
                el.style.background = '#10b981';
                el.style.color = 'white';
                el.style.opacity = '1';
            }
        });
    }
    
    document.getElementById('act4-next-btn-container').style.display = 'block';
};

window.nextAct4Sentence = function() {
    window.currentAct4Idx++;
    const container = document.getElementById('reading-activity-container');
    if (container) {
        const backBtn = container.querySelector('.btn-back').outerHTML;
        container.innerHTML = backBtn + window.renderAct4Content();
    }
};

// ==========================================
// WRITING APP LOGIC
// ==========================================

window.openWritingActivity = function(activityId) {
    console.log("Opening writing activity:", activityId);
    
    const grid = document.querySelector('#app-writing .activities-grid');
    const container = document.getElementById('writing-activity-container');
    
    if(grid) grid.style.display = 'none';
    if(container) container.classList.remove('hidden');

    let content = '';
    const headerHtml = `
        <button class="btn-back" onclick="closeActivity('#app-writing .activities-grid', 'writing-activity-container')" style="margin-bottom: 2rem;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            العودة للأنشطة
        </button>
    `;

    switch(activityId) {
        case 'writing-act-1':
            content = renderWritingAct1();
            break;
        case 'writing-act-2':
            content = renderWritingAct2();
            break;
        case 'writing-act-3':
            content = renderWritingAct3();
            break;
        case 'writing-act-4':
            content = renderWritingAct4();
            break;
        default:
            content = `<p>النشاط قيد التطوير...</p>`;
    }

    if(container) container.innerHTML = headerHtml + content;
    
    // Initialize specific activity logic if needed
    if(activityId === 'writing-act-3') initDragAndDrop();
};

// --- Activity 1: Creative Writing from Image ---
window.writingScenes = [
    {
        title: "وصف مشهد طبيعي",
        image: "nature.png",
        wordBank: ["الطبيعة", "الخلابة", "الأشجار", "العالية", "السماء", "الصافية", "الطيور", "المغردة", "النهر", "الجاري"],
        modelAnswer: "في يوم مشمس، وقفت أتأمل الطبيعة الخلابة. كانت الأشجار العالية تتمايل برقة مع النسيم العليل، والسماء الصافية تتزين ببعض الغيوم البيضاء. استمعت إلى الطيور المغردة التي ملأت المكان بألحانها، وشاهدت النهر الجاري بمياهه العذبة."
    },
    {
        title: "وصف المدينة المزدحمة",
        image: "city.png",
        wordBank: ["المدينة", "المزدحمة", "السيارات", "الملونة", "المباني", "الشاهقة", "الناس", "الشوارع", "النشاط", "الضجيج"],
        modelAnswer: "ذهبت في جولة إلى المدينة المزدحمة، فشاهدت الشوارع المليئة بالناس والنشاط. كانت السيارات الملونة تملأ الطرقات وتصدر ضجيجاً عالياً، بينما ارتفعت المباني الشاهقة لتعانق السحاب في منظر مهيب يعبر عن التطور."
    },
    {
        title: "رحلة إلى الفضاء",
        image: "space.png",
        wordBank: ["الفضاء", "الواسع", "الكواكب", "المضيئة", "النجوم", "اللامعة", "المركبة", "الفضائية", "رائد", "عجائب"],
        modelAnswer: "تخيلت نفسي رائد فضاء أركب المركبة الفضائية وأنطلق نحو الفضاء الواسع. هناك، رأيت الكواكب المضيئة تدور في مداراتها، وتأملت النجوم اللامعة التي تزين ظلمة الكون وتكشف عن عجائب لا حصر لها."
    }
];

if (typeof window.currentWritingSceneIdx === 'undefined') window.currentWritingSceneIdx = 0;

window.renderWritingAct1 = function() {
    const scene = window.writingScenes[window.currentWritingSceneIdx];
    const wordBankHtml = scene.wordBank.map(w => `<span class="word-pill">${w}</span>`).join('');
    
    return `
        <div class="activity-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                <button onclick="prevWritingScene()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="المشهد السابق">▶</button>
                <h2 class="activity-title" style="margin: 0; text-align: center;">${scene.title}</h2>
                <button onclick="nextWritingScene()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="المشهد التالي">◀</button>
            </div>
            
            <p class="activity-desc" style="text-align:center;">تأمل المشهد وتخيل أنك هناك. اكتب فقرة تصف ما تراه وتشعر به مستخدماً بنك الكلمات لمساعدتك.</p>
            
            <div style="text-align:center; margin-bottom: 2rem;">
                <div style="width:100%; max-width:600px; height:350px; border-radius:12px; margin:0 auto; overflow: hidden; box-shadow:var(--shadow-md); background: #f1f5f9;">
                    <img src="${scene.image}" alt="${scene.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />
                </div>
            </div>

            <div class="word-bank">
                <div class="word-bank-title">بنك الكلمات المساعدة:</div>
                ${wordBankHtml}
            </div>

            <textarea id="writing-input-1" class="writing-textarea" placeholder="ابدأ الكتابة هنا..."></textarea>
            
            <button class="submit-btn" onclick="submitWritingAct1()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                أرسل وقارن إجابتك
            </button>

            <div id="model-answer-1" class="model-answer-box" style="display:none;">
                <div class="model-answer-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
                    نموذج مقترح للإجابة
                </div>
                <p>${scene.modelAnswer}</p>
                <p style="margin-top:1rem; font-size:0.9rem; color:var(--text-muted);">*قارن بين ما كتبته وهذا النموذج لتتعلم طرقاً جديدة في التعبير.</p>
            </div>
        </div>
    `;
};

window.nextWritingScene = function() {
    window.currentWritingSceneIdx = (window.currentWritingSceneIdx + 1) % window.writingScenes.length;
    updateWritingAct1Content();
};

window.prevWritingScene = function() {
    window.currentWritingSceneIdx = (window.currentWritingSceneIdx - 1 + window.writingScenes.length) % window.writingScenes.length;
    updateWritingAct1Content();
};

window.updateWritingAct1Content = function() {
    const container = document.getElementById('writing-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-writing .activities-grid', 'writing-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderWritingAct1();
    }
};

window.submitWritingAct1 = function() {
    const input = document.getElementById('writing-input-1').value.trim();
    if(input.length < 10) {
        alert('الرجاء كتابة فقرة معبرة أطول قليلاً قبل الإرسال.');
        return;
    }
    document.getElementById('model-answer-1').style.display = 'block';
    window.scrollTo({ top: document.getElementById('model-answer-1').offsetTop, behavior: 'smooth' });
};

// --- Activity 2: Story Completion ---
window.writingStories = [
    {
        title: "الكائن الغريب",
        start: "في إحدى الليالي المقمرة، بينما كان أحمد يسير في الغابة القريبة من قريته، سمع صوتاً غريباً يصدر من وراء الشجيرات الكثيفة. اقترب بحذر شديد، ولما أزاح الأغصان، وجد كائناً صغيراً يتوهج بضوء أزرق خافت، يبدو عليه الخوف والضياع. قرر أحمد أن يمد يده ببطء...",
        modelEnd: "... قرر أحمد أن يمد يده ببطء، فقفز الكائن الصغير بلطف واستقر في كفه. تبين أنه طائر نادر من طيور الغابة السحرية ضل طريقه. أخذ أحمد الطائر إلى قريته واعتنى به حتى كبر وقوي جناحاه، ثم أطلقه في الغابة ليطير محلقاً بسلام، وظل هذا الطائر يزور أحمد كل مساء تقديراً لمعروفه."
    },
    {
        title: "الخريطة الغامضة",
        start: "عندما دخل طارق مكتبة المدرسة القديمة، لاحظ كتاباً قديماً مغطى بالغبار على أحد الرفوف العلوية. وبمجرد أن فتحه، انبعث منه نور غريب وبدأت الكلمات تتحرك على الصفحات مشكلة خريطة سرية تقود إلى كنز مخفي داخل أروقة المدرسة...",
        modelEnd: "... قرر طارق أن يتتبع الخريطة مع أصدقائه، فاكتشفوا أن الخريطة تقودهم إلى قبو المدرسة القديم حيث وجدوا صندوقاً مليئاً بالكتب النادرة والقصص القديمة التي قرروا إهداءها لمكتبة المدرسة، فكان ذلك الكنز الحقيقي هو المعرفة."
    },
    {
        title: "رحلة الفضاء المدرسية",
        start: "في عام 2050، انطلقت أول رحلة مدرسية إلى محطة الفضاء. كانت ليلى تنظر من النافذة مبهورة برؤية كوكب الأرض من الفضاء، وفجأة أعلن القبطان عن تعطل أنظمة التوجيه الآلي للمركبة، وطلب مساعدة الطلاب...",
        modelEnd: "... استخدم الطلاب ما تعلموه في دروس العلوم والرياضيات لمساعدة القبطان، واقترحوا حلاً ذكياً لإعادة ضبط الأنظمة يدوياً. نجحت الفكرة وعادت المركبة لمسارها الصحيح وسط فرحة الجميع، وأكملوا رحلتهم بأمان محققين إنجازاً علمياً رائعاً."
    }
];

if (typeof window.currentWritingStoryIdx === 'undefined') window.currentWritingStoryIdx = 0;

window.renderWritingAct2 = function() {
    const story = window.writingStories[window.currentWritingStoryIdx];
    
    return `
        <div class="activity-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                <button onclick="prevWritingStory()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="القصة السابقة">▶</button>
                <h2 class="activity-title" style="margin: 0; text-align: center;">إكمال القصة: ${story.title}</h2>
                <button onclick="nextWritingStory()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="القصة التالية">◀</button>
            </div>
            
            <p class="activity-desc" style="text-align:center;">اقرأ بداية القصة بتمعن، ثم أطلق العنان لخيالك واكتب نهاية مناسبة ومثيرة لها.</p>
            
            <div style="background:var(--surface); border-right:4px solid var(--primary); padding:1.5rem; border-radius:8px; margin-bottom:2rem; font-size:1.2rem; line-height:1.8;">
                "${story.start}"
            </div>

            <textarea id="writing-input-2" class="writing-textarea" placeholder="أكمل أحداث القصة من هنا..."></textarea>
            
            <button class="submit-btn" onclick="submitWritingAct2()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                احفظ النهاية
            </button>

            <div id="model-answer-2" class="model-answer-box" style="display:none;">
                <div class="model-answer-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
                    أحسنت أيها الكاتب المبدع!
                </div>
                <p>لقد قمت بتأليف نهاية خاصة بك. الخيال هو سر الإبداع في الكتابة. تذكر دائماً استخدام علامات الترقيم الصحيحة والحفاظ على تسلسل الأفكار.</p>
                <div style="margin-top:1rem; padding-top:1rem; border-top:1px dashed #10b981;">
                    <strong style="color:#059669;">نهاية مقترحة:</strong>
                    <br>${story.modelEnd}
                </div>
            </div>
        </div>
    `;
};

window.nextWritingStory = function() {
    window.currentWritingStoryIdx = (window.currentWritingStoryIdx + 1) % window.writingStories.length;
    updateWritingAct2Content();
};

window.prevWritingStory = function() {
    window.currentWritingStoryIdx = (window.currentWritingStoryIdx - 1 + window.writingStories.length) % window.writingStories.length;
    updateWritingAct2Content();
};

window.updateWritingAct2Content = function() {
    const container = document.getElementById('writing-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-writing .activities-grid', 'writing-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderWritingAct2();
    }
};

window.submitWritingAct2 = function() {
    const input = document.getElementById('writing-input-2').value.trim();
    if(input.length < 15) {
        alert('قصتك تبدو قصيرة جداً. أضف المزيد من التفاصيل المشوقة!');
        return;
    }
    document.getElementById('model-answer-2').style.display = 'block';
    window.scrollTo({ top: document.getElementById('model-answer-2').offsetTop, behavior: 'smooth' });
};

// --- Activity 3: Sentence Ordering (Drag and Drop) ---
window.writingAct3Paragraphs = [
    {
        title: "نشاط الفلاح",
        sentences: [
            { id: 's3', text: 'وبعد أن استراح قليلاً، عاد إلى عمله بنشاط.' },
            { id: 's1', text: 'استيقظ الفلاح مبكراً قبل شروق الشمس.' },
            { id: 's4', text: 'وفي المساء عاد إلى بيته سعيداً بما أنجزه.' },
            { id: 's2', text: 'وتوجه إلى حقله ليزرع البذور ويسقي الأرض.' }
        ],
        correctOrder: ['s1', 's2', 's3', 's4']
    },
    {
        title: "زيارة المكتبة",
        sentences: [
            { id: 'p2', text: 'ثم جلس في زاوية هادئة وبدأ يقرأ بتركيز.' },
            { id: 'p1', text: 'دخل أحمد مكتبة المدرسة بهدوء.' },
            { id: 'p4', text: 'وأخيراً أعاد الكتاب إلى مكانه وشكر أمين المكتبة.' },
            { id: 'p3', text: 'بحث في الرفوف المخصصة للعلوم واختار كتاباً مفيداً.' }
        ],
        correctOrder: ['p1', 'p3', 'p2', 'p4']
    },
    {
        title: "رحلة مدرسية",
        sentences: [
            { id: 'r2', text: 'وركبنا الحافلة ونحن ننشد الأناشيد الجميلة.' },
            { id: 'r4', text: 'وعدنا في المساء ونحن نحمل أجمل الذكريات.' },
            { id: 'r1', text: 'تجمع الطلاب في باحة المدرسة صباحاً.' },
            { id: 'r3', text: 'عندما وصلنا للمتحف، شاهدنا آثار أجدادنا العظيمة.' }
        ],
        correctOrder: ['r1', 'r2', 'r3', 'r4']
    }
];

if (typeof window.currentWritingAct3Idx === 'undefined') window.currentWritingAct3Idx = 0;

window.renderWritingAct3 = function() {
    const paragraph = window.writingAct3Paragraphs[window.currentWritingAct3Idx];
    let shuffled = [...paragraph.sentences].sort(() => Math.random() - 0.5);
    
    let html = `
        <div class="activity-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                <button onclick="prevWritingAct3()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الفقرة السابقة">▶</button>
                <h2 class="activity-title" style="margin: 0; text-align: center;">بناء الفقرة: ${paragraph.title}</h2>
                <button onclick="nextWritingAct3()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="الفقرة التالية">◀</button>
            </div>
            
            <p class="activity-desc" style="text-align:center;">قم بسحب وإفلات الجمل التالية لترتيبها ترتيباً منطقياً وتكوين فقرة صحيحة المعنى.</p>
            
            <div id="sortable-sentences" class="sentences-container">
    `;
    
    shuffled.forEach(s => {
        html += `
            <div class="draggable-sentence" draggable="true" data-id="${s.id}">
                <div class="drag-handle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                </div>
                <div style="flex:1; font-size:1.1rem;">${s.text}</div>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <button class="submit-btn" onclick="checkWritingAct3()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                تحقق من الترتيب
            </button>
            <div id="act3-feedback" style="text-align:center; margin-top:1.5rem; font-weight:bold; font-size:1.2rem; min-height:2rem;"></div>
        </div>
    `;
    return html;
};

window.nextWritingAct3 = function() {
    window.currentWritingAct3Idx = (window.currentWritingAct3Idx + 1) % window.writingAct3Paragraphs.length;
    updateWritingAct3Content();
};

window.prevWritingAct3 = function() {
    window.currentWritingAct3Idx = (window.currentWritingAct3Idx - 1 + window.writingAct3Paragraphs.length) % window.writingAct3Paragraphs.length;
    updateWritingAct3Content();
};

window.updateWritingAct3Content = function() {
    const container = document.getElementById('writing-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-writing .activities-grid', 'writing-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderWritingAct3();
        initDragAndDrop(); // Re-initialize drag & drop listeners on new elements
    }
};

function initDragAndDrop() {
    const container = document.getElementById('sortable-sentences');
    if(!container) return;
    
    let draggingEle;
    
    container.addEventListener('dragstart', function(e) {
        if(e.target.classList.contains('draggable-sentence')) {
            draggingEle = e.target;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', null);
            setTimeout(() => e.target.style.opacity = '0.5', 0);
        }
    });
    
    container.addEventListener('dragend', function(e) {
        if(e.target.classList.contains('draggable-sentence')) {
            e.target.style.opacity = '1';
            draggingEle = null;
            // Remove drop indicators
            [...container.children].forEach(child => {
                child.style.borderTop = '';
                child.style.borderBottom = '';
            });
        }
    });
    
    container.addEventListener('dragover', function(e) {
        e.preventDefault();
        const target = e.target.closest('.draggable-sentence');
        if(target && target !== draggingEle) {
            const rect = target.getBoundingClientRect();
            const next = (e.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
            
            // reset borders
            [...container.children].forEach(child => {
                child.style.borderTop = '';
                child.style.borderBottom = '';
            });
            
            if(next) {
                target.style.borderBottom = '2px solid var(--primary)';
            } else {
                target.style.borderTop = '2px solid var(--primary)';
            }
        }
    });
    
    container.addEventListener('drop', function(e) {
        e.preventDefault();
        const target = e.target.closest('.draggable-sentence');
        if(target && target !== draggingEle) {
            const rect = target.getBoundingClientRect();
            const next = (e.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
            if(next) {
                container.insertBefore(draggingEle, target.nextSibling);
            } else {
                container.insertBefore(draggingEle, target);
            }
        }
        // reset borders
        [...container.children].forEach(child => {
            child.style.borderTop = '';
            child.style.borderBottom = '';
        });
    });
}

window.checkWritingAct3 = function() {
    const container = document.getElementById('sortable-sentences');
    const items = container.querySelectorAll('.draggable-sentence');
    let currentOrder = [];
    items.forEach(item => currentOrder.push(item.getAttribute('data-id')));
    
    const paragraph = window.writingAct3Paragraphs[window.currentWritingAct3Idx];
    const feedback = document.getElementById('act3-feedback');
    let isCorrect = true;
    
    for(let i=0; i<currentOrder.length; i++) {
        if(currentOrder[i] !== paragraph.correctOrder[i]) {
            isCorrect = false;
            break;
        }
    }
    
    if(isCorrect) {
        feedback.innerHTML = '<span style="color:#10b981;">✔️ رائع! الترتيب صحيح، والفقرة مترابطة تماماً.</span>';
        items.forEach(i => {
            i.style.border = '2px solid #10b981';
            i.style.background = 'rgba(16, 185, 129, 0.05)';
        });
    } else {
        feedback.innerHTML = '<span style="color:#ef4444;">❌ الترتيب يحتاج إلى تعديل. حاول قراءة الجمل بالتسلسل لتكتشف الخلل.</span>';
    }
};

// --- Activity 4: Error Correction ---
window.writingAct4Texts = [
    {
        title: "قصة أحمد في المدرسة",
        parts: [
            { text: "ذَهَبَ احمد", isError: true, options: ["احمد", "أحمد", "إحمد"], correct: "أحمد", explanation: "كلمة أحمد تبدأ بهمزة قطع." },
            { text: " إلى المدرسةِ " },
            { text: "مُبَكراً", isError: true, options: ["مُبَكراً", "مُبَكِّرًا", "مُبَكِّرةً"], correct: "مُبَكِّرًا", explanation: "تنوين الفتح يكتب على الحرف الأخير ويزاد ألف إذا لم تكن تاء مربوطة." },
            { text: "، ولعب مع " },
            { text: "اصدقائهِ", isError: true, options: ["اصدقائه", "أصدقائهِ", "إصدقائهِ"], correct: "أصدقائهِ", explanation: "أصدقاء تبدأ بهمزة قطع." },
            { text: " في الفناءِ. وكان الجو " },
            { text: "جميلٌ", isError: true, options: ["جميلٌ", "جميلاً", "جميلٍ"], correct: "جميلاً", explanation: "خبر كان يكون منصوباً." },
            { text: "." }
        ]
    },
    {
        title: "رحلة إلى الشاطئ",
        parts: [
            { text: "في يوم العطلة، ذهبت " },
            { text: "الأسره", isError: true, options: ["الأسره", "الأسرةُ", "الاسرة"], correct: "الأسرةُ", explanation: "الأسرة تنتهي بتاء مربوطة وتبدأ بهمزة قطع." },
            { text: " إلى " },
            { text: "شاطئ", isError: true, options: ["شاطئ", "شاطِئِ", "شاطيء"], correct: "شاطِئِ", explanation: "الهمزة المتطرفة تكتب على الياء لأن ما قبلها مكسور." },
            { text: " البحر. هناك، " },
            { text: "رءا", isError: true, options: ["رءا", "رأى", "راءا"], correct: "رأى", explanation: "رأى تكتب بالألف المقصورة." },
            { text: " الأطفال قوارب الصيد " },
            { text: "تطوفو", isError: true, options: ["تطوفو", "تطفو", "تطوفا"], correct: "تطفو", explanation: "الفعل المضارع تطفو لا يحتاج لواو الجماعة هنا." },
            { text: " على سطح الماء." }
        ]
    },
    {
        title: "في حديقة الحيوان",
        parts: [
            { text: "زرت حديقة الحيوان ورأيت الأسد، " },
            { text: "لاكن", isError: true, options: ["لاكن", "لكن", "لاكِن"], correct: "لكن", explanation: "لكن من الكلمات التي بها حرف ينطق ولا يكتب." },
            { text: " النمر كان نائماً. رمى الأطفال " },
            { text: "الطعام", isError: true, options: ["الطعام", "الطعامَ", "الطعامُ"], correct: "الطعامَ", explanation: "الطعامَ مفعول به منصوب." },
            { text: " للقرود، فشكرهم الحارس " },
            { text: "قائلا", isError: true, options: ["قائلا", "قائلاً", "قائلن"], correct: "قائلاً", explanation: "تنوين الفتح يكتب على الحرف الأخير ويزاد ألف." },
            { text: ": " },
            { text: "أشكركم", isError: true, options: ["اشكركم", "أشكركم", "إشكركم"], correct: "أشكركم", explanation: "الفعل المضارع يبدأ بهمزة قطع." },
            { text: " على لطفكم." }
        ]
    }
];

if (typeof window.currentWritingAct4Idx === 'undefined') window.currentWritingAct4Idx = 0;
window.act4ErrorsFixed = 0;

window.renderWritingAct4 = function() {
    window.act4ErrorsFixed = 0;
    const currentTextObj = window.writingAct4Texts[window.currentWritingAct4Idx];
    const totalErrors = currentTextObj.parts.filter(w => w.isError).length;
    
    let html = `
        <div class="activity-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; background: var(--background); padding: 1rem; border-radius: 8px;">
                <button onclick="prevWritingAct4()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="النص السابق">▶</button>
                <h2 class="activity-title" style="margin: 0; text-align: center;">المحرر اللغوي: ${currentTextObj.title}</h2>
                <button onclick="nextWritingAct4()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--primary);" title="النص التالي">◀</button>
            </div>
            <p class="activity-desc" style="text-align:center;">النص التالي يحتوي على أخطاء إملائية ونحوية. اضغط على الكلمة الخاطئة لتصحيحها من بين الخيارات.</p>
            
            <div style="display:flex; justify-content:space-between; margin-bottom:1rem; font-weight:bold; color:var(--text-muted);">
                <span>الأخطاء المصححة: <span id="act4-counter">0</span> / ${totalErrors}</span>
            </div>

            <div class="correction-text">
    `;
    
    currentTextObj.parts.forEach((part, idx) => {
        if(part.isError) {
            html += `<span class="error-word" id="err-word-${idx}" onclick="openCorrectionModal(${idx})">${part.text}</span>`;
        } else {
            html += `<span>${part.text}</span>`;
        }
    });
    
    html += `
            </div>
            
            <div id="act4-success-msg" style="display:none; background:var(--grad-green); color:white; padding:1rem; border-radius:8px; text-align:center; font-weight:bold; font-size:1.2rem; margin-top:2rem;">
                🎉 أحسنت أيها المحرر اللغوي المبدع! لقد صححت جميع الأخطاء بنجاح.
            </div>

            <!-- Modal -->
            <div id="correction-modal" class="modal-overlay">
                <div class="modal-content">
                    <h3 style="color:var(--primary); margin-bottom:1rem;">تصحيح الكلمة</h3>
                    <p id="modal-err-word" style="font-size:1.2rem; color:#ef4444; text-decoration:line-through; font-weight:bold; margin-bottom: 1rem;"></p>
                    <p style="font-weight:bold; margin-bottom: 0.5rem;">اختر الإجابة الصحيحة:</p>
                    <div id="modal-options-container" style="display: flex; gap: 10px; justify-content: center; margin-bottom: 1rem; flex-wrap: wrap;">
                    </div>
                    <p id="modal-feedback" style="color:#ef4444; font-size:0.9rem; min-height:1.2rem; margin-bottom:1rem;"></p>
                    <div class="modal-actions">
                        <button class="btn-cancel" onclick="closeCorrectionModal()">إلغاء</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    return html;
};

window.nextWritingAct4 = function() {
    window.currentWritingAct4Idx = (window.currentWritingAct4Idx + 1) % window.writingAct4Texts.length;
    updateWritingAct4Content();
};

window.prevWritingAct4 = function() {
    window.currentWritingAct4Idx = (window.currentWritingAct4Idx - 1 + window.writingAct4Texts.length) % window.writingAct4Texts.length;
    updateWritingAct4Content();
};

window.updateWritingAct4Content = function() {
    const container = document.getElementById('writing-activity-container');
    if(container) {
        const headerHtml = `
            <button class="btn-back" onclick="closeActivity('#app-writing .activities-grid', 'writing-activity-container')" style="margin-bottom: 2rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                العودة للأنشطة
            </button>
        `;
        container.innerHTML = headerHtml + window.renderWritingAct4();
    }
};

window.currentEditingIdx = -1;

window.openCorrectionModal = function(idx) {
    const el = document.getElementById(`err-word-${idx}`);
    if(el.classList.contains('fixed')) return; // Already fixed
    
    window.currentEditingIdx = idx;
    const currentTextObj = window.writingAct4Texts[window.currentWritingAct4Idx];
    const part = currentTextObj.parts[idx];
    
    document.getElementById('modal-err-word').innerText = part.text;
    document.getElementById('modal-feedback').innerText = '';
    
    // Render options
    const optionsContainer = document.getElementById('modal-options-container');
    let optionsHtml = '';
    part.options.forEach(opt => {
        optionsHtml += `<button class="option-btn" onclick="checkCorrection('${opt}')" style="min-width: 80px;">${opt}</button>`;
    });
    optionsContainer.innerHTML = optionsHtml;

    document.getElementById('correction-modal').classList.add('active');
};

window.closeCorrectionModal = function() {
    document.getElementById('correction-modal').classList.remove('active');
    window.currentEditingIdx = -1;
};

window.checkCorrection = function(chosenOption) {
    const currentTextObj = window.writingAct4Texts[window.currentWritingAct4Idx];
    const part = currentTextObj.parts[window.currentEditingIdx];
    const feedback = document.getElementById('modal-feedback');
    
    if(chosenOption === part.correct) {
        // Success
        const editingIdx = window.currentEditingIdx;
        closeCorrectionModal();
        const el = document.getElementById(`err-word-${editingIdx}`);
        el.innerText = part.correct;
        el.classList.add('fixed');
        el.setAttribute('data-tooltip', part.explanation);
        
        // Show explanation tooltip briefly
        const tooltip = document.createElement('div');
        tooltip.style.position = 'absolute';
        tooltip.style.background = '#1e293b';
        tooltip.style.color = '#fff';
        tooltip.style.padding = '0.5rem 1rem';
        tooltip.style.borderRadius = '4px';
        tooltip.style.fontSize = '0.9rem';
        tooltip.style.zIndex = '100';
        tooltip.style.pointerEvents = 'none';
        tooltip.style.boxShadow = 'var(--shadow-md)';
        tooltip.innerText = part.explanation;
        
        const rect = el.getBoundingClientRect();
        tooltip.style.top = (rect.top - 40 + window.scrollY) + 'px';
        tooltip.style.left = (rect.left + rect.width/2) + 'px';
        tooltip.style.transform = 'translateX(-50%)';
        document.body.appendChild(tooltip);
        
        setTimeout(() => tooltip.remove(), 3000);

        window.act4ErrorsFixed++;
        document.getElementById('act4-counter').innerText = window.act4ErrorsFixed;
        
        const totalErrors = currentTextObj.parts.filter(w => w.isError).length;
        if(window.act4ErrorsFixed >= totalErrors) {
            document.getElementById('act4-success-msg').style.display = 'block';
        }
        
    } else {
        feedback.innerText = 'إجابة خاطئة، حاول مرة أخرى وفكر في القواعد الإملائية والنحوية.';
    }
};


