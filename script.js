const carousel = document.querySelector('#servicesCarousel');
const nextButton = document.querySelector('[data-carousel-next]');

if (carousel && nextButton) {
  nextButton.addEventListener('click', () => {
    const card = carousel.querySelector('.offer-card');
    if (!card) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap || getComputedStyle(carousel).gap) || 24;
    const step = card.getBoundingClientRect().width + gap;
    const isEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 10;

    carousel.scrollTo({ left: isEnd ? 0 : carousel.scrollLeft + step, behavior: 'smooth' });
  });
}

const highlightCallButton = () => {
  const params = new URLSearchParams(window.location.search);
  const callButton = document.querySelector('#callButton');
  if (!callButton || params.get('highlight') !== 'call') return;

  setTimeout(() => {
    callButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
    callButton.classList.add('is-highlighted');
    setTimeout(() => callButton.classList.remove('is-highlighted'), 1900);
  }, 250);
};
highlightCallButton();

const projectData = {
  kirochnaya: {
    title: 'Кирочная, 24',
    cover: 'assets/img/project-1.jpg',
    lead: 'Квартира-студия для молодой студентки архитектурного факультета.',
    tags: ['42 м²', 'Студия', 'Санкт-Петербург', '2025', 'Реализовано'],
    text: [
      'Пространство отражает характер своей хозяйки — смелый, творческий и независимый. Светлая база интерьера дополнена глубокими бордовыми акцентами, которые добавляют интерьеру выразительности и создают запоминающийся образ.',
      'Несмотря на компактную площадь, квартира объединяет все необходимые сценарии жизни: учебу, отдых, прием гостей и работу над творческими проектами. Продуманная планировка, мягкие формы мебели и сочетание современных решений с архитектурными деталями делают пространство одновременно функциональным и вдохновляющим.'
    ],
    gallery: ['kirochnaya-1.jpg', 'kirochnaya-2.jpg', 'kirochnaya-3.jpg', 'kirochnaya-4.jpg', 'kirochnaya-5.jpg']
  },
  rubinstein: {
    title: 'Рубинштейна, 12',
    cover: 'assets/img/project-2.jpg',
    lead: 'Большая квартира для семьи, владеющей брендом ювелирных украшений.',
    tags: ['118 м²', '4 комнаты', 'Семейная квартира', '2025', 'Реализовано'],
    text: [
      'Интерьер построен на сочетании насыщенных бордовых оттенков, стекла, глянцевых поверхностей и выразительных декоративных деталей — как отражение мира ювелирного дизайна, где важны свет, фактура и точность композиции.',
      'Пространство рассчитано на взрослую семью: у каждого есть своя приватная зона, но общие помещения остаются центром дома. Гостиная, прихожая и ванная воспринимаются как единая коллекция интерьерных решений — смелых, тактильных и немного театральных.',
      'В проекте важную роль играют материалы: стеклоблоки, глубокая керамика, дерево, цветные акценты и мягкое освещение. Они создают ощущение дорогого, но живого пространства, где статусность не выглядит холодной.'
    ],
    gallery: ['rubinstein-1.jpg','rubinstein-2.jpg','rubinstein-3.jpg','rubinstein-4.jpg','rubinstein-5.jpg']
  },
  malaya: {
    title: 'Малая Морская, 18',
    cover: 'assets/img/project-3.jpg',
    lead: 'Интерьер для молодой мамы, которая следит за трендами и ведет блог.',
    tags: ['92 м²', '3 комнаты', 'Мама + ребенок', '2025', 'Реализовано'],
    text: [
      'Пространство создавалось как отражение ее характера — яркого, творческого и открытого к экспериментам. Основой проекта стала идея современного интерьера с элементами арт-дизайна.',
      'Здесь нет случайных деталей: насыщенные красные акценты, необычные формы мебели, авторские декоративные решения и смелые цветовые сочетания формируют запоминающийся образ квартиры.',
      'Общественная зона спроектирована для съемок контента, встреч с друзьями и семейного отдыха. Детская комната получилась яркой, но при этом функциональной — с местом для игр, творчества и учебы.'
    ],
    gallery: ['malaya-1.jpg','malaya-2.jpg','malaya-3.jpg','malaya-4.jpg','malaya-5.jpg']
  },
  petrovsky: {
    title: 'Петровский проспект, 5',
    cover: 'assets/img/project-4.jpg',
    lead: 'Однокомнатная квартира для молодого профессионала, который ценит тишину и самовыражение.',
    tags: ['58 м²', '1 комната', 'Холостяк', '2025', 'Реализовано'],
    text: [
      'Основной задачей проекта стало создание спокойной и эстетичной среды, в которой можно отключиться от городского ритма, не теряя при этом индивидуальности.',
      'Светлые стены и натуральные материалы формируют спокойный фон, а глубокие винные оттенки, графичные элементы и коллекционные предметы мебели придают интерьеру характер.',
      'Несмотря на компактную площадь, квартира получила несколько функциональных сценариев: зону отдыха, полноценную кухню-гостиную, рабочее место и просторную ванную комнату.'
    ],
    gallery: ['petrovsky-1.jpg','petrovsky-2.jpg','petrovsky-3.jpg','petrovsky-4.jpg','petrovsky-5.jpg']
  },
  saperny: {
    title: 'Сапёрный переулок, 10',
    cover: 'assets/img/project-5.jpg',
    lead: 'Дом с историей, вкусом и характером для пары, которая всю жизнь окружала себя красотой.',
    tags: ['142 м²', '4 комнаты', 'Исторический фонд', '2024', 'Реализовано'],
    text: [
      'Интерьер для супружеской пары, которая прожила вместе более сорока лет. Она — в прошлом законодательница моды, человек с безупречным вкусом и любовью к красивым вещам. Он — спокойный и надежный спутник, всегда поддерживавший ее идеи.',
      'Основой проекта стало бережное сочетание классической петербургской архитектуры и современного коллекционного дизайна. Высокие потолки с лепниной, французский паркет и исторические детали подчеркивают характер дома.',
      'Каждая комната отражает историю хозяев: предметы искусства, редкие книги, памятные вещи из путешествий и дизайнерские объекты, выбранные не по трендам, а по любви.'
    ],
    gallery: ['saperny-1.jpg','saperny-2.jpg','saperny-3.jpg','saperny-4.jpg']
  },
  zelenina: {
    title: 'Большая Зеленина, 31',
    cover: 'assets/img/project-6.jpg',
    lead: 'Интерьер для семейной пары юристов, где профессиональная репутация становится частью архитектуры.',
    tags: ['118 м²', '4 комнаты', 'Дом + работа', '2025', 'Реализовано'],
    text: [
      'Для заказчиков было важно создать пространство, способное одновременно выполнять две функции: оставаться уютным домом и производить правильное впечатление на клиентов во время встреч и консультаций.',
      'Концепция проекта строится на сочетании сдержанной респектабельности и современной эстетики. Глубокие винные, терракотовые и изумрудные оттенки подчеркивают статус владельцев.',
      'Квартира включает домашний кабинет для переговоров, просторную общую зону для встреч и отдыха, а также приватные помещения, полностью отделенные от клиентской части пространства.'
    ],
    gallery: ['zelenina-1.jpg','zelenina-2.jpg','zelenina-3.jpg','zelenina-4.jpg']
  },
  liteyny: {
    title: 'Литейный проспект, 46',
    cover: 'assets/img/project-7.jpg',
    lead: 'Дом, где каждая индивидуальность важна.',
    tags: ['156 м²', '6 комнат', 'Семья с пятью детьми', '2025', 'Реализовано'],
    text: [
      'Эта квартира создавалась для большой семьи, где каждый член обладает ярким характером и собственными интересами. Родители — практикующие психологи, воспитывающие пятерых детей разного возраста.',
      'Концепция интерьера строится вокруг идеи многообразия. Каждый ребенок получил собственную территорию для самовыражения: место для творчества, учебы, игр и отдыха.',
      'Большая кухня-гостиная стала главным местом семейной жизни. Яркие акценты, необычные предметы мебели и авторский декор отражают живой характер семьи и создают атмосферу, в которой всегда есть место новым идеям.'
    ],
    gallery: ['liteyny-1.jpg','liteyny-2.jpg','liteyny-3.jpg','liteyny-4.jpg','liteyny-5.jpg','liteyny-6.jpg','liteyny-7.jpg']
  },
  kamennoostrovsky: {
    title: 'Каменноостровский, 73',
    cover: 'assets/img/project-8.jpg',
    lead: 'Диалог двух поколений в историческом Петербурге.',
    tags: ['118 м²', '4 комнаты', 'Отец и сын', '2025', 'Реализовано'],
    text: [
      'Эта квартира создавалась для отца и его четырнадцатилетнего сына. После переезда они хотели получить пространство, которое отражало бы новый этап их жизни — более осознанный, свободный и наполненный совместными увлечениями.',
      'Историческая архитектура квартиры сохранила свою основу — высокие потолки, лепнину и классические пропорции помещений. На этом фоне появились насыщенные цвета, необычные формы мебели, яркие арт-объекты и смелые сочетания фактур.',
      'Детская комната стала личным миром подростка, где есть место как для учебы, так и для самовыражения. Интерьер получился респектабельным, живым и способным меняться вместе со своими владельцами.'
    ],
    gallery: ['kamennoostrovsky-1.jpg','kamennoostrovsky-2.jpg','kamennoostrovsky-3.jpg','kamennoostrovsky-4.jpg','kamennoostrovsky-5.jpg','kamennoostrovsky-6.jpg','kamennoostrovsky-7.jpg']
  },
  moika: {
    title: 'Набережная Мойки, 61',
    cover: 'assets/img/project-9.jpg',
    lead: 'Квартира, которая продолжается за окном.',
    tags: ['132 м²', '5 комнат', 'Вид на Мойку', '2025', 'Реализовано'],
    text: [
      'Главным героем проекта стал вид на Мойку, поэтому интерьер не конкурирует с окружающей архитектурой, а продолжает её. Голубые оттенки проходят через все помещения, словно отражения воды за окнами.',
      'Бордовые акценты перекликаются с кирпичными фасадами исторического Петербурга, а сложные текстуры и насыщенные материалы напоминают о многослойности городской среды.',
      'Пространство организовано так, чтобы взгляд постоянно возвращался к реке и фасадам напротив. Интерьер словно растворяет границу между домом и городом, благодаря чему квартира воспринимается значительно больше своих реальных размеров.'
    ],
    gallery: ['moika-1.jpg','moika-2.jpg','moika-3.jpg','moika-4.jpg','moika-5.jpg']
  }
};

const projectCards = document.querySelectorAll('.project-card[data-project-key]');

if (projectCards.length) {
  let activeProject = null;
  let activeGallery = [];
  let activeLightboxIndex = 0;

  const getFullImagePath = (imgName) => imgName.startsWith('assets/') ? imgName : `assets/img/${imgName}`;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox__close" type="button" aria-label="Закрыть">×</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Предыдущее фото">‹</button>
    <img class="lightbox__image" src="" alt="">
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Следующее фото">›</button>
    <div class="lightbox__counter" aria-live="polite"></div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector('.lightbox__image');
  const lightboxClose = lightbox.querySelector('.lightbox__close');
  const lightboxPrev = lightbox.querySelector('.lightbox__nav--prev');
  const lightboxNext = lightbox.querySelector('.lightbox__nav--next');
  const lightboxCounter = lightbox.querySelector('.lightbox__counter');

  const renderLightbox = () => {
    if (!activeGallery.length) return;
    const src = getFullImagePath(activeGallery[activeLightboxIndex]);
    lightboxImage.src = src;
    lightboxImage.alt = `${activeProject?.title || 'Проект'}, фото ${activeLightboxIndex + 1}`;
    lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeGallery.length}`;
    const hasMany = activeGallery.length > 1;
    lightboxPrev.hidden = !hasMany;
    lightboxNext.hidden = !hasMany;
    lightboxCounter.hidden = !hasMany;
  };

  const openLightbox = (index = 0) => {
    activeLightboxIndex = Math.max(0, Math.min(index, activeGallery.length - 1));
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightboxImage.src = '';
    document.body.style.overflow = document.querySelector('.project-modal.is-open') ? 'hidden' : '';
  };

  const moveLightbox = (direction) => {
    if (!activeGallery.length) return;
    activeLightboxIndex = (activeLightboxIndex + direction + activeGallery.length) % activeGallery.length;
    renderLightbox();
  };

  const projectModal = document.createElement('div');
  projectModal.className = 'project-modal';
  projectModal.innerHTML = `
    <div class="project-modal__dialog" role="dialog" aria-modal="true" aria-label="Карточка проекта">
      <button class="project-modal__close" type="button" aria-label="Закрыть">×</button>
      <div class="project-modal__top">
        <img class="project-modal__cover" src="" alt="">
        <div class="project-modal__info">
          <h2></h2>
          <p class="project-modal__lead"></p>
          <div class="project-modal__tags"></div>
          <div class="project-modal__text"></div>
        </div>
      </div>
      <h3 class="project-modal__gallery-title">Дополнительные фотографии проекта</h3>
      <div class="project-carousel">
        <button class="project-carousel__btn project-carousel__btn--prev" type="button" data-project-prev aria-label="Предыдущее фото">‹</button>
        <div class="project-carousel__track" data-project-track></div>
        <button class="project-carousel__btn project-carousel__btn--next" type="button" data-project-next aria-label="Следующее фото">›</button>
      </div>
    </div>
  `;
  document.body.appendChild(projectModal);

  const modalCover = projectModal.querySelector('.project-modal__cover');
  const modalTitle = projectModal.querySelector('.project-modal__info h2');
  const modalLead = projectModal.querySelector('.project-modal__lead');
  const modalTags = projectModal.querySelector('.project-modal__tags');
  const modalText = projectModal.querySelector('.project-modal__text');
  const modalTrack = projectModal.querySelector('[data-project-track]');
  const projectClose = projectModal.querySelector('.project-modal__close');
  const prev = projectModal.querySelector('[data-project-prev]');
  const next = projectModal.querySelector('[data-project-next]');

  const openProjectModal = (project) => {
    activeProject = project;
    activeGallery = [project.cover, ...project.gallery.map((name) => getFullImagePath(name))];
    activeLightboxIndex = 0;

    modalCover.src = project.cover;
    modalCover.alt = project.title;
    modalTitle.textContent = project.title;
    modalLead.textContent = project.lead;
    modalTags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join('');
    modalText.innerHTML = project.text.map((paragraph) => `<p>${paragraph}</p>`).join('');
    modalTrack.innerHTML = activeGallery
      .map((src, index) => `<button class="project-carousel__item" type="button" aria-label="Открыть фото ${index + 1}"><img src="${src}" alt="${project.title}, фото ${index + 1}"></button>`)
      .join('');

    modalTrack.querySelectorAll('.project-carousel__item').forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    modalCover.onclick = () => openLightbox(0);
    modalTrack.scrollTo({ left: 0, behavior: 'auto' });
    projectModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    projectModal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  projectCards.forEach((card) => {
    const project = projectData[card.dataset.projectKey];
    if (!project) return;
    card.addEventListener('click', () => openProjectModal(project));
  });

  const moveProjectCarousel = (direction) => {
    const item = modalTrack.querySelector('.project-carousel__item');
    if (!item) return;
    const gap = parseFloat(getComputedStyle(modalTrack).columnGap || getComputedStyle(modalTrack).gap) || 14;
    const step = item.getBoundingClientRect().width + gap;
    modalTrack.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  prev.addEventListener('click', () => moveProjectCarousel(-1));
  next.addEventListener('click', () => moveProjectCarousel(1));
  lightboxPrev.addEventListener('click', (event) => { event.stopPropagation(); moveLightbox(-1); });
  lightboxNext.addEventListener('click', (event) => { event.stopPropagation(); moveLightbox(1); });
  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  projectClose.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) moveLightbox(diff > 0 ? -1 : 1);
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    const isLightboxOpen = lightbox.classList.contains('is-open');
    const isProjectOpen = projectModal.classList.contains('is-open');

    if (event.key === 'Escape') {
      if (isLightboxOpen) return closeLightbox();
      if (isProjectOpen) return closeProjectModal();
    }

    if (!isLightboxOpen) return;
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });
}
