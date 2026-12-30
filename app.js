
const IMG_DIR = 'assets/img/';

const SCREEN_BACKGROUNDS = {
  'screen-welcome': `${IMG_DIR}bg_welcome.jpg`,
  'screen-hall': `${IMG_DIR}bg_hall.jpg`,
  'screen-street': `${IMG_DIR}bg_street.jpg`,
  'screen-corridor': `${IMG_DIR}bg_corridor.jpg`,
  'screen-story': `${IMG_DIR}bg_story.jpg`,
  'screen-gallery': `${IMG_DIR}corridor_bg.jpg`,
  'screen-quiz-intro': `${IMG_DIR}bg_quiz.jpg`,
  'screen-quiz': `${IMG_DIR}bg_quiz.jpg`
};

const state = {
  lastLocation: 'screen-hall',
  storyPopupText: '',
  pendingQuizKey: null,
  activeQuiz: null,
  quizIndex: 0,
  galleryKey: null,
  galleryIndex: 0,
  completedQuizzes: (() => {
    try {
      return JSON.parse(localStorage.getItem('gift_quiz_done') || '{}');
    } catch (error) {
      console.warn('Не удалось прочитать сохранённый прогресс:', error);
      return {};
    }
  })()
};

const QUIZ_HALL_REWARDS = [
  { text: 'Кто же, если не Посланник', img: `${IMG_DIR}quiz_hall_1.jpg` },
  { text: 'Интересно, что там происходило?', img: `${IMG_DIR}quiz_hall_2.jpg` },
  { text: 'Это было по душу Советника', img: `${IMG_DIR}quiz_hall_3.jpg` },
  { text: 'Надеюсь он простит  нас всех', img: `${IMG_DIR}quiz_hall_4.jpg` },
  { text: 'Легендарный ивент', img: `${IMG_DIR}quiz_hall_5.jpg` },
  { text: 'Остальные цитаты того дня не менее интересные', img: `${IMG_DIR}quiz_hall_6.jpg` },
  { text: 'Ши Мэй плохого не скажет', img: `${IMG_DIR}quiz_hall_7.jpg` },
  { text: 'Согласен с тобой', img: `${IMG_DIR}quiz_hall_8.jpg` },
  { text: 'Сюэ Сэн', img: `${IMG_DIR}quiz_hall_9.jpg` },
  { text: 'Зато это наш проклятый флуд', img: `${IMG_DIR}quiz_hall_10.jpg` }
];

const QUIZZES = {
  hall_10: {
    title: 'Застольные цитаты',
    description: 'За этот год было сказано очень многое и встречено очень много людей.\tИ собравшись на новый год за столом пришло время вспомнить самые запомнившиеся цитаты и людей их сказавших. Угадывай чьи высказывания)',
    returnTo: 'screen-hall',
    mode: 'image_reward',
    questions: [
      { q: 'Верность должна быть всегда чему-то одному – одной женщине, одному виду травы...', options: ['Ши Мэй', 'Инь Юй', 'Цзян Чен'], correct: 1, rewardText: QUIZ_HALL_REWARDS[0].text, rewardImg: QUIZ_HALL_REWARDS[0].img },
      { q: 'СТОП, МНЕ НЕ ПРИЯТНО', options: ['Лань Сычжуй', 'Сюэ Мэн', 'Мэй Няньцин'], correct: 0, rewardText: QUIZ_HALL_REWARDS[1].text, rewardImg: QUIZ_HALL_REWARDS[1].img },
      { q: '*кокетливо достаёт скальпель*', options: ['Му Цинфан', 'Хуа Бинань', 'Цзян Си'], correct: 2, rewardText: QUIZ_HALL_REWARDS[2].text, rewardImg: QUIZ_HALL_REWARDS[2].img },
      { q: 'Да простит меня владыка', options: ['Ты, Ханьсюэ', 'Цюань Ичжень', 'Фэнь Синь'], correct: 2, rewardText: QUIZ_HALL_REWARDS[3].text, rewardImg: QUIZ_HALL_REWARDS[3].img },
      { q: 'Достал карту совы на скакалке.\nВы сами сделали свой выбор ивента, господа.', options: ['Владыка', 'Советник', 'А есть ещё варианты?'], correct: 1, rewardText: QUIZ_HALL_REWARDS[4].text, rewardImg: QUIZ_HALL_REWARDS[4].img },
      { q: 'Пожалуйста..душите меня..', options: ['Хэ Сюань', 'Дух Старости', 'Дух Смерти'], correct: 0, rewardText: QUIZ_HALL_REWARDS[5].text, rewardImg: QUIZ_HALL_REWARDS[5].img },
      { q: '- он 10/10 но он не падает на колени при виде тебя\n- сломай ему ноги нахуй....', options: ['Цзян Чен', 'Инь Юй', 'Ши Мэй'], correct: 2, rewardText: QUIZ_HALL_REWARDS[6].text, rewardImg: QUIZ_HALL_REWARDS[6].img },
      { q: 'Нас уже не отмолишь', options: ['Сюэ Мэн', 'Ты, Ханьсюэ', 'Цюань Ичжень'], correct: 1, rewardText: QUIZ_HALL_REWARDS[7].text, rewardImg: QUIZ_HALL_REWARDS[7].img },
      { q: 'Начинается', options: ['Начинается?', 'Сюэ Мэн', 'Начинается...'], correct: 1, rewardText: QUIZ_HALL_REWARDS[8].text, rewardImg: QUIZ_HALL_REWARDS[8].img },
      { q: 'Этот флуд проклят', options: ['Чу Ваньнин', 'Хэ Сюань', 'Владыка'], correct: 0, rewardText: QUIZ_HALL_REWARDS[9].text, rewardImg: QUIZ_HALL_REWARDS[9].img }
    ]
  },

  corridor_8: {
    title: 'Как прошёл этот год?',
    description: 'За год произошло много интересного и пора проверить помнишь ли ты как всё начиналось',
    returnTo: 'screen-corridor',
    mode: 'next_button',
    questions: [
      { q: 'Когда же всё началось? В какой же день ты зашёл к нам.', options: ['4 мая', '14 мая', '24 мая'], correct: 1 },
      { q: 'А во сколько тебя приняли в группу?', options: ['12:35', '17:05', '18:45'], correct: 2 },
      { q: 'И вот тебя добавили в чат, Советник сделал зазывалку и твои будущие друзья уже ждали. Кто же первый поприветствовал тебя (не считая приветствий от Владыки и Советника)', options: ['Дух Смерти', 'Цзян Си', 'Таньлан Цзюнь'], correct: 0 },
      { q: 'В сторону приветствия, что же самое первое написал ты?', options: ['Приветствую', 'Всем здравствуйте!', 'Доброго вечера'], correct: 1 },
      { q: 'Наш любимый, родной предсказатель. Сколько различных предсказаний он нам выдаёт за год. Кстати, какое было для тебя первым?', options: ['Сегодня звезды советуют тебе больше отдыхать. Ты и так делаешь это каждый день, но ладно.', 'Завтра проведи весь день в одежде, в которой проснёшься и посмотри на результат! Ты очень удивишься!', 'Не слушай сегодня тех, кто говорит о тебе плохие вещи - шли их всех на хуй! А вот завтра к их словам стоит прислушать'], correct: 2 },
      { q: 'А сколько невероятных предсказаний ты получил за год?', options: ['150', '228', '98'], correct: 0 },
      { q: 'И ещё немного статистики! Сколько раз было сказано "Доброе утро" за год?', options: ['127 раз', '185 раз', '227 раз'], correct: 0 },
      { q: 'Извечный вопрос каждого человека: Зачем я существую? В чём смысл жизни? Кто я? Сколько раз было сказано, кто я?', options: ['51 раз', '13 раз', '37 раз'], correct: 1 }
    ]
  }
};

const GALLERIES = {
  corridor_album_1: {
    title: 'Фрески',
    bg: `${IMG_DIR}corridor_bg.jpg`,
    photos: [
      { src: `${IMG_DIR}album1_1.png`, caption: '' },
      { src: `${IMG_DIR}album1_2.png`, caption: '' },
      { src: `${IMG_DIR}album1_3.png`, caption: '' },
      { src: `${IMG_DIR}album1_4.png`, caption: '' },
      { src: `${IMG_DIR}album1_5.png`, caption: '' },
      { src: `${IMG_DIR}album1_6.png`, caption: '' },
      { src: `${IMG_DIR}album1_7.png`, caption: '' },
      { src: `${IMG_DIR}album1_8.png`, caption: '' },
      { src: `${IMG_DIR}album1_9.png`, caption: '' },
      { src: `${IMG_DIR}album1_10.png`, caption: '' }
    ]
  },

  corridor_album_2: {
    title: 'НЕ СМОТРИ!',
    bg: `${IMG_DIR}corridor_bg.jpg`,
    photos: [
      { src: `${IMG_DIR}album2_1.jpg`, caption: 'Сказано же не смотреть!' },
      { src: `${IMG_DIR}album2_2.jpg`, caption: 'Я предупреждал...' }
    ]
  }
};

const preloadedImages = new Set();

function preloadPhoto(src) {
  if (!src || src.startsWith('data:') || preloadedImages.has(src)) return;

  preloadedImages.add(src);

  const img = new Image();
  img.src = src;
}

function applyScreenBackgrounds() {
  Object.entries(SCREEN_BACKGROUNDS).forEach(([screenId, bgSrc]) => {
    const el = document.getElementById(screenId);

    if (!el || !bgSrc) return;

    preloadPhoto(bgSrc);
    el.style.backgroundImage = `url('${bgSrc}')`;
  });
}

function preloadNeighbors(album, index) {
  const photos = album?.photos || [];

  if (photos.length <= 1) return;

  const total = photos.length;
  const prevIdx = (index - 1 + total) % total;
  const nextIdx = (index + 1) % total;

  preloadPhoto(photos[prevIdx]?.src);
  preloadPhoto(photos[nextIdx]?.src);
}

function preloadQuizRewards() {
  QUIZ_HALL_REWARDS.forEach((item) => preloadPhoto(item.img));
}

function showScreen(id) {
  const targetScreen = document.getElementById(id);
  const quizScreen = document.getElementById('screen-quiz');

  if (!targetScreen) {
    console.warn(`Экран не найден: ${id}`);
    return;
  }

  if (quizScreen?.classList.contains('active') && id !== 'screen-quiz') {
    return;
  }

  document.querySelectorAll('.screen').forEach((s) => {
    s.classList.remove('active');
  });

  targetScreen.classList.add('active');

  if (['screen-hall', 'screen-street', 'screen-corridor'].includes(id)) {
    state.lastLocation = id;
  }
}

function openStoryScreen(fromLocation, text, popupText = '', popupImg = `${IMG_DIR}story_hint.png`) {
  state.lastLocation = fromLocation;
  state.storyPopupText = popupText || 'Дополнительная заметка к этой истории.';

  document.getElementById('story-text').textContent = text;

  const imgEl = document.getElementById('story-popup-img');

  if (imgEl) {
    imgEl.style.display = '';
    imgEl.src = popupImg;
    preloadPhoto(popupImg);
  }

  showScreen('screen-story');
}

function openStoryPopup() {
  openModal(state.storyPopupText);
}

function openGalleryScreen(galleryKey) {
  const album = GALLERIES[galleryKey];

  if (!album || !album.photos.length) return;

  state.galleryKey = galleryKey;
  state.galleryIndex = 0;

  const bgSrc = album.bg || SCREEN_BACKGROUNDS['screen-gallery'];

  preloadPhoto(bgSrc);

  const screen = document.getElementById('screen-gallery');

  if (screen) {
    screen.style.backgroundImage = bgSrc ? `url('${bgSrc}')` : '';
  }

  renderGalleryPhoto();
  showScreen('screen-gallery');
}

function renderGalleryPhoto() {
  const album = GALLERIES[state.galleryKey];

  if (!album || !album.photos.length) return;

  const photo = album.photos[state.galleryIndex];

  document.getElementById('gallery-title').textContent = album.title;

  document.getElementById('gallery-counter').textContent =
    `${state.galleryIndex + 1} / ${album.photos.length}`;

  const imgEl = document.getElementById('gallery-img');

  imgEl.style.display = '';
  imgEl.src = photo.src;

  imgEl.onerror = () => {
    imgEl.style.display = 'none';
  };

  document.getElementById('gallery-caption').textContent = photo.caption || '';

  preloadPhoto(photo.src);
  preloadNeighbors(album, state.galleryIndex);
}

function prevPhoto() {
  const album = GALLERIES[state.galleryKey];

  if (!album || !album.photos.length) return;

  const total = album.photos.length;

  state.galleryIndex = (state.galleryIndex - 1 + total) % total;

  renderGalleryPhoto();
}

function nextPhoto() {
  const album = GALLERIES[state.galleryKey];

  if (!album || !album.photos.length) return;

  const total = album.photos.length;

  state.galleryIndex = (state.galleryIndex + 1) % total;

  renderGalleryPhoto();
}

let touchStartX = 0;

const swipeArea = document.getElementById('gallery-swipe-area');

if (swipeArea) {
  swipeArea.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  swipeArea.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;

    if (Math.abs(dx) > 45) {
      if (dx < 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }
    }
  }, { passive: true });
}

function openModal(text) {
  document.getElementById('modal-text').textContent = text;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

function openQuizIntro(quizKey) {
  const quiz = QUIZZES[quizKey];

  if (!quiz) return;

  state.pendingQuizKey = quizKey;

  document.getElementById('quiz-intro-title').textContent = quiz.title || 'Квиз';
  document.getElementById('quiz-intro-description').textContent = quiz.description || '';

  showScreen('screen-quiz-intro');
}

function cancelQuizIntro() {
  const quiz = QUIZZES[state.pendingQuizKey];
  const returnTo = quiz?.returnTo || state.lastLocation;

  state.pendingQuizKey = null;

  showScreen(returnTo);
}

function beginActiveQuiz() {
  const quizKey = state.pendingQuizKey;

  state.pendingQuizKey = null;

  if (!quizKey) return;

  startQuiz(quizKey);
}

function startQuiz(quizKey) {
  if (!QUIZZES[quizKey]) return;

  state.activeQuiz = quizKey;
  state.quizIndex = 0;

  if (quizKey === 'hall_10') {
    preloadQuizRewards();
  }

  document.querySelectorAll('.screen').forEach((s) => {
    s.classList.remove('active');
  });

  document.getElementById('screen-quiz').classList.add('active');

  renderQuestion();
}

function renderQuestion() {
  const quiz = QUIZZES[state.activeQuiz];

  if (!quiz) return;

  const item = quiz.questions[state.quizIndex];

  const feedback = document.getElementById('quiz-feedback');
  const actions = document.getElementById('quiz-actions');
  const optionsEl = document.getElementById('quiz-options');

  document.getElementById('quiz-progress').textContent =
    `Вопрос ${state.quizIndex + 1} из ${quiz.questions.length}`;

  document.getElementById('quiz-question').textContent = item.q;

  feedback.innerHTML = '';
  actions.innerHTML = '';
  optionsEl.innerHTML = '';

  item.options.forEach((opt, i) => {
    const btn = document.createElement('button');

    btn.type = 'button';
    btn.className = 'opt-btn';
    btn.textContent = opt;

    btn.onclick = () => {
      if (i !== item.correct) {
        btn.classList.add('wrong');

        feedback.innerHTML =
          '<span class="quiz-wrong-text">Попробуйте ещё раз</span>';

        return;
      }

      optionsEl.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });

      btn.classList.add('correct');

      const nextLabel =
        state.quizIndex + 1 < quiz.questions.length
          ? 'Далее'
          : 'Завершить квиз';

      const nextCorridorLabel =
        state.quizIndex + 1 < quiz.questions.length
          ? 'Перейти к следующему вопросу'
          : 'Завершить квиз';

      if (quiz.mode === 'image_reward') {
        feedback.innerHTML = `
          <div class="quiz-correct-text">${item.rewardText || 'Верно!'}</div>
          <img class="reward-img" src="${item.rewardImg}" alt="reward" onerror="this.style.display='none'">
        `;

        actions.innerHTML = `
          <button class="btn" type="button" onclick="nextQuestion()">
            ${nextLabel}
          </button>
        `;
      } else {
        feedback.innerHTML =
          '<div class="quiz-correct-text">Верно!</div>';

        actions.innerHTML = `
          <button class="btn" type="button" onclick="nextQuestion()">
            ${nextCorridorLabel}
          </button>
        `;
      }
    };

    optionsEl.appendChild(btn);
  });
}

function nextQuestion() {
  const quiz = QUIZZES[state.activeQuiz];

  if (!quiz) return;

  if (state.quizIndex + 1 < quiz.questions.length) {
    state.quizIndex++;
    renderQuestion();
  } else {
    const finishedKey = state.activeQuiz;
    const returnTo = quiz.returnTo;

    state.completedQuizzes[finishedKey] = true;

    try {
      localStorage.setItem(
        'gift_quiz_done',
        JSON.stringify(state.completedQuizzes)
      );
    } catch (error) {
      console.warn('Не удалось сохранить прогресс:', error);
    }

    state.activeQuiz = null;

    document.querySelectorAll('.screen').forEach((s) => {
      s.classList.remove('active');
    });

    document.getElementById(returnTo).classList.add('active');

    openModal('Умничка!');
  }
}

// ========================================
// ОБРАБОТЧИКИ КНОПОК-КАРТИНОК
// ========================================

function bindClick(id, handler) {
  const element = document.getElementById(id);

  if (!element) {
    console.warn(`Кнопка не найдена: #${id}`);
    return;
  }

  element.addEventListener('click', handler);
}

function bindHotspotHandlers() {

  // ГЛАВНЫЙ ЗАЛ

  bindClick('hotspot-hall-quiz', () => {
    openQuizIntro('hall_10');
  });

  bindClick('hotspot-hall-2', () => {
    openModal('Пусть 2027-й будет добрым!');
  });

  bindClick('hotspot-hall-3', () => {
    openModal('Сил, вдохновения и побед');
  });


  // УЛИЦА

  bindClick('hotspot-street-story', () => {
    openStoryScreen(
      'screen-street',
      'Интересный факт. Сяо Ян первый раз появился у тебя 22 июня, а имя ему дали только 27 июня.  Вообще поразительно, что не знаю друг друга в лицо и многих по именам, всё равно мы стали друзьями, появилось куча мемов и даже детей с собаками.  Я фанат А-Нина и Минъе. В общем, Спасибо за этот год, за эти воспоминания и за то что ты такой хороший есть'
    );
  });

  bindClick('hotspot-street-2', () => {
    openModal('Пусть сбудется самое заветное желание!');
  });

  bindClick('hotspot-street-3', () => {
    openModal('Желаю жить без стресса и дедлайнов!');
  });


  // КОРИДОР

  bindClick('hotspot-corridor-quiz', () => {
    openQuizIntro('corridor_8');
  });

  bindClick('hotspot-corridor-story', () => {
    openStoryScreen(
      'screen-corridor',
      'Первое впечатление всегда обманчивое, но не в этот раз. Ты сразу показался мне очень добрым и чутким человеком. Ты умеешь расположить к себе людей и вызывать их доверие. Честно, я очень боялся и стеснялся тебе писать и отвечать, вот уж такая у меня первая реакция на людей с которыми хочется познакомится ближе. Я невероятно рад, что ты зашёл к нам'
    );
  });

  bindClick('hotspot-corridor-gallery1', () => {
    openGalleryScreen('corridor_album_1');
  });

  bindClick('hotspot-corridor-gallery2', () => {
    openGalleryScreen('corridor_album_2');
  });

  bindClick('hotspot-corridor-5', () => {
    openModal('В зеркале отражается праздничный дом.');
  });
}

// ========================================
// ЗАПУСК
// ========================================

applyScreenBackgrounds();

bindHotspotHandlers();

// Если картинка квиза зала находится отдельно от кнопки,
// подключаем к ней переход на экран квиза.

const hallQuizImage = document.querySelector(
  '#screen-hall > img[src*="hall_quiz.png"]'
);

if (hallQuizImage) {
  hallQuizImage.style.cursor = 'pointer';

  hallQuizImage.addEventListener('click', () => {
    openQuizIntro('hall_10');
  });
}
