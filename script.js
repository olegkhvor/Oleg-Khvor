const characters = [
    {
        id: 1,
        name: "Gumball Watterson",
        russianName: "Гамбол Ваттерсон",
        species: "Кот",
        age: 12,
        personality: "Наивный, энергичный, оптимистичный",
        description: "Главный герой, синий кот, который всегда попадает в невероятные приключения",
        firstAppearance: "The DVD",
        voiceActor: "Логан Гроув",
        family: ["Николь", "Ричард", "Анаис", "Дарвин", "Фрэнки", "Гранма Джо", "Лук"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/9/94/GumballSeason3ownards.png/revision/latest?cb=20170715155521&path-prefix=ru"
    },
    {
        id: 2,
        name: "Darwin Watterson",
        russianName: "Дарвин Ваттерсон",
        species: "Золотая рыбка",
        age: 10,
        personality: "Добрый, наивный, моральный компас",
        description: "Приёмный брат Гамбола, бывшая золотая рыбка, которая выросла ноги и стала частью семьи",
        firstAppearance: "The DVD",
        voiceActor: "Квон Си Ян",
        family: ["Гамбол", "Николь", "Ричард", "Анаис", "Фрэнки", "Гранма Джо"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/f/f2/DarwinSeason3ownards.png/revision/latest?cb=20250322150638&path-prefix=ru"
    },
    {
        id: 3,
        name: "Anais Watterson",
        russianName: "Анаис Ваттерсон",
        species: "Кролик",
        age: 4,
        personality: "Умная, зрелая, саркастичная",
        description: "Младшая сестра Гамбола и Дарвина, гениальный ребёнок",
        firstAppearance: "The Third",
        voiceActor: "Келер Санчес",
        family: ["Гамбол", "Дарвин", "Николь", "Ричард", "Фрэнки", "Гранма Джо"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/2/2e/AnaisSeason3ownards.png/revision/latest?cb=20170821232144&path-prefix=ru"
    },
    {
        id: 4,
        name: "Nicole Watterson",
        russianName: "Николь Ваттерсон",
        species: "Кошка",
        age: 42,
        personality: "Строгая, заботливая, вспыльчивая",
        description: "Мама Гамбола, Дарвина и Анаис, работает в отделе финансов",
        firstAppearance: "The DVD",
        voiceActor: "Тереза Галлахер",
        family: ["Ричард", "Гамбол", "Дарвин", "Анаис", "Фрэнки", "Гранма Джо", "Лук"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/3/3d/NicoleSeason2.png/revision/latest?cb=20170821234023&path-prefix=ru"
    },
    {
        id: 5,
        name: "Richard Watterson",
        russianName: "Ричард Ваттерсон",
        species: "Кролик",
        age: 48,
        personality: "Ленивый, безответственный, добрый",
        description: "Папа семейства, постоянно сидит без работы и смотрит телевизор",
        firstAppearance: "The DVD",
        voiceActor: "Дэн Расселл",
        family: ["Николь", "Гамбол", "Дарвин", "Анаис", "Фрэнки", "Гранма Джо"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/8/87/RichardSeson3ownards.png/revision/latest?cb=20170821235856&path-prefix=ru"
    },
    {
        id: 6,
        name: "Frankie Watterson",
        russianName: "Фрэнки Ваттерсон",
        species: "Кошка",
        age: 75,
        personality: "Эксцентричная, творческая, забывчивая",
        description: "Бабушка Гамбола, мать Ричарда, известная художница",
        firstAppearance: "The Painting",
        voiceActor: "Сандра Диккинсон",
        family: ["Ричард", "Гранма Джо", "Гамбол", "Дарвин", "Анаис", "Николь"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/0/0b/FrankieTheOutside.png/revision/latest?cb=20170822003959&path-prefix=ru"
    },
    {
        id: 7,
        name: "Granny Joanne",
        russianName: "Бабушка Джоан",
        species: "Кролик",
        age: 78,
        personality: "Строгая, традиционная, заботливая",
        description: "Бабушка со стороны Ричарда, живёт на ферме",
        firstAppearance: "The Responsible",
        voiceActor: "Анита Роджерс",
        family: ["Ричард", "Фрэнки", "Гамбол", "Дарвин", "Анаис", "Николь"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/8/88/Season_2_Jojo.png/revision/latest?cb=20170820191628&path-prefix=ru"
    },
    {
        id: 8,
        name: "Louie Watterson",
        russianName: "Луи Ваттерсон",
        species: "Кот",
        age: 45,
        personality: "Весёлый, беззаботный, авантюрный",
        description: "Брат Николь, дядя Гамбола, путешественник",
        firstAppearance: "The Uncle",
        voiceActor: "Джон Бенжамин Хикки",
        family: ["Николь", "Гамбол", "Дарвин", "Анаис"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/8/86/LouieTheManOwnards.png/revision/latest?cb=20170822002735&path-prefix=ru"
    },
    {
        id: 9,
        name: "Penny Fitzgerald",
        russianName: "Пенни Фитцджеральд",
        species: "Арахис (в форме привидения)",
        age: 12,
        personality: "Добрая, понимающая, романтичная",
        description: "Подруга Гамбола, которая сначала была загадочным существом в ракушке",
        firstAppearance: "The Shell",
        voiceActor: "Джессика Макдональд",
        family: ["Патрик", "Пиппа"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/2/23/PennyTheShellOwnards.png/revision/latest?cb=20170822011136&path-prefix=ru"
    },
    {
        id: 10,
        name: "Tobias Wilson",
        russianName: "Тобиас Уилсон",
        species: "Человек",
        age: 12,
        personality: "Богатый, самовлюблённый, наивный",
        description: "Богатый одноклассник Гамбола, который живёт в огромном особняке",
        firstAppearance: "The Third",
        voiceActor: "Джессика Макдональд",
        family: ["Мистер Уилсон"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/8/88/TobiasSeason2ownards.png/revision/latest?cb=20170822012639&path-prefix=ru"
    },
    {
        id: 11,
        name: "Carrie Krueger",
        russianName: "Кэрри Крюгер",
        species: "Привидение",
        age: "Неизвестно",
        personality: "Готичная, саркастичная, загадочная",
        description: "Подруга-привидение, которая влюблена в Дарвина",
        firstAppearance: "The Ghost",
        voiceActor: "Тереза Галлахер",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/5/50/CarrieSeason2ownards.png/revision/latest?cb=20170822034856&path-prefix=ru"
    },
    {
        id: 12,
        name: "Banana Joe",
        russianName: "Банан Джо",
        species: "Банан",
        age: 12,
        personality: "Весёлый, глупый, оптимистичный",
        description: "Одноклассник Гамбола, который говорит с сильным немецким акцентом",
        firstAppearance: "The Pressure",
        voiceActor: "Юэн Бэйли",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/6/69/JoeSeason2ownards.png/revision/latest?cb=20170822014326&path-prefix=ru"
    },
    {
        id: 13,
        name: "Masami Yoshida",
        russianName: "Масами Ёсида",
        species: "Облако",
        age: 12,
        personality: "Избалованная, капризная, богатая",
        description: "Подруга Пенни, дочь владельца крупной корпорации",
        firstAppearance: "The Pressure",
        voiceActor: "Мишель Ломбардо",
        family: ["Мистер Ёсида"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/2/26/S2Masami.png/revision/latest?cb=20140225105247&path-prefix=ru"
    },
    {
        id: 14,
        name: "Sarah G. Lato",
        russianName: "Сара Г. Лато",
        species: "Картофельный салат",
        age: 12,
        personality: "Гиперактивная, навязчивая, эксцентричная",
        description: "Одержимая фанатка Гамбола, которая постоянно преследует его",
        firstAppearance: "The Gi",
        voiceActor: "Джессика Макдональд",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/6/6c/%D0%A1%D0%B0%D1%80%D0%B0.png/revision/latest?cb=20181215201452&path-prefix=ru"
    },
    {
        id: 15,
        name: "Alan Keane",
        russianName: "Алан Кин",
        species: "Пузырь",
        age: 12,
        personality: "Идеалист, перфекционист, надоедливый",
        description: "Популярный ученик, который всегда пытается всех исправить",
        firstAppearance: "The Third",
        voiceActor: "Юэн Бэйли",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/f/fe/AlanSeason2onwards.png/revision/latest?cb=20170822022350&path-prefix=ru"
    },
    {
        id: 16,
        name: "Rocky Robinson",
        russianName: "Рокки Робинсон",
        species: "Камень",
        age: 12,
        personality: "Ленивый, апатичный, философский",
        description: "Ленивый одноклассник, который всегда лежит на земле",
        firstAppearance: "The Third",
        voiceActor: "Дэн Расселл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/a/a3/RockySeason3ownards.jpg/revision/latest?cb=20170822010328&path-prefix=ru"
    },
    {
        id: 17,
        name: "Tina Rex",
        russianName: "Тина Рекс",
        species: "Тираннозавр",
        age: 18,
        personality: "Крутая, саркастичная, старшеклассница",
        description: "Старшеклассница-динозавр, которая работает в торговом центре",
        firstAppearance: "The Pressure",
        voiceActor: "Тереза Галлахер",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/a/a4/TinaSeason2ownards.png/revision/latest?cb=20170822015453&path-prefix=ru"
    },
    {
        id: 18,
        name: "Hector Jotunheim",
        russianName: "Гектор Йотунхейм",
        species: "Викинг",
        age: 12,
        personality: "Агрессивный, громкий, воинственный",
        description: "Одноклассник-викинг, который всегда носит шлем",
        firstAppearance: "The Third",
        voiceActor: "Юэн Бэйли",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/3/31/Hector.png/revision/latest?cb=20130529113059&path-prefix=ru"
    },
    {
        id: 19,
        name: "Carmen",
        russianName: "Кармен",
        species: "Кактус",
        age: 12,
        personality: "Колючая, независимая, таинственная",
        description: "Одноклассница-кактус, которая нравится Дарвину",
        firstAppearance: "The Spoon",
        voiceActor: "Тереза Галлахер",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/d/d4/CarmenSeason2ownards.png/revision/latest?cb=20170822042522&path-prefix=ru"
    },
    {
        id: 20,
        name: "Julius Oppenheimer Jr.",
        russianName: "Джулиус Оппенгеймер-младший",
        species: "Робот",
        age: 12,
        personality: "Логичный, аналитический, безэмоциональный",
        description: "Одноклассник-робот, который всё анализирует",
        firstAppearance: "The Third",
        voiceActor: "Юэн Бэйли",
        family: [],
        image: "https://static.wikia.nocookie.net/awog/images/1/1c/Julius_Oppenheimer_Jr.png"
    },
    {
        id: 21,
        name: "Terri",
        russianName: "Терри",
        species: "Бактерия",
        age: 12,
        personality: "Громкая, энергичная, болтливая",
        description: "Одна из близняшек-бактерий, которая всегда кричит",
        firstAppearance: "The Third",
        voiceActor: "Кристина Пуччиоли",
        family: ["Терри"],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/3/3f/TeriSeason2ownards.png/revision/latest?cb=20170822041950&path-prefix=ru"
    },
    {
        id: 22,
        name: "Mr. Small",
        russianName: "Мистер Смолл",
        species: "Яйцо",
        age: 45,
        personality: "Добрый, терпеливый, оптимистичный",
        description: "Директор школы Элмора, всегда сохраняет позитивный настрой",
        firstAppearance: "The Third",
        voiceActor: "Дэн Расселл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/5/5d/SmallSeason2ownards.png/revision/latest?cb=20170822033042&path-prefix=ru"
    },
    {
        id: 23,
        name: "Leslie",
        russianName: "Лесли",
        species: "Цветок",
        age: 12,
        personality: "Добрый, иногда наглый, нежный",
        description: "Цветок, ходящий в горшке.",
        firstAppearance: "The Third",
        voiceActor: "Керри Шейл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/3/38/Leslie.png/revision/latest?cb=20140225104927&path-prefix=ru"
    },
    {
        id: 24,
        name: "Principal Brown",
        russianName: "Директор Браун",
        species: "Мешок для мусора",
        age: 55,
        personality: "Строгий, организованный, педантичный",
        description: "Бывший директор школы, перфекционист",
        firstAppearance: "The Third",
        voiceActor: "Дэн Расселл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/0/06/Brown.png/revision/latest?cb=20170822024800&path-prefix=ru"
    },
    {
        id: 25,
        name: "Miss Simian",
        russianName: "Мисс Симиан",
        species: "Обезьяна",
        age: 65,
        personality: "Строгая, злая, садистская",
        description: "Учительница начальных классов, которая ненавидит детей",
        firstAppearance: "The Third",
        voiceActor: "Керри Шейл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/a/aa/Mssimian.png/revision/latest?cb=20140225104503&path-prefix=ru"
    },
    {
        id: 26,
        name: "Rob",
        russianName: "Роб",
        species: "Робот",
        age: "Неизвестно",
        personality: "Злой, мстительный, одержимый",
        description: "Злой двойник Гамбола из параллельной вселенной",
        firstAppearance: "The Remote",
        voiceActor: "Логан Гроув",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/9/94/RobTheNobodyOnwards.png/revision/latest?cb=20170822071100&path-prefix=ru"
    },
    {
        id: 27,
        name: "Bobert",
        russianName: "Боберт",
        species: "Робот",
        age: 12,
        personality: "Роботизированный, логичный, наивный",
        description: "Робот-одноклассник, который пытается понять человеческие эмоции",
        firstAppearance: "The Third",
        voiceActor: "Дэн Расселл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/d/db/S2Bobert.png/revision/latest?cb=20130529112731&path-prefix=ru"
    },
    {
        id: 28,
        name: "Idaho",
        russianName: "Айдахо",
        species: "Картофелена",
        age: 12,
        personality: "Дружелюбный, весёлый, скромный",
        description: "Айдахо может тяжело переносить вредную пищу",
        firstAppearance: "The Third",
        voiceActor: "Хьюго Гарольд-Гаррисон",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/d/d6/IdahoSeason2onwards.png/revision/latest?cb=20170822064630&path-prefix=ru"
    },
    {
        id: 29,
        name: "Molly",
        russianName: "Молли",
        species: "Инопланетянин",
        age: 12,
        personality: "Тихая, застенчивая, мистическая",
        description: "Одноклассница-инопланетянка, которая редко говорит",
        firstAppearance: "The Third",
        voiceActor: "Мишель Ломбардо",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/b/b3/MollyCurrent.png/revision/latest?cb=20170822044231&path-prefix=ru"
    },
    {
        id: 30,
        name: "Larry",
        russianName: "Ларри",
        species: "Каменный оригами",
        age: 21,
        personality: "Сообразительный, трудолюбивый, серьезный",
        description: "Одноклассник-енот, который любит искусство и музыку",
        firstAppearance: "The DVD",
        voiceActor: "Керри Шейл",
        family: [],
        image: "https://static.wikia.nocookie.net/theamazingworldofgumball/images/c/c2/LarrySeason2onwards.png/revision/latest?cb=20170822073349&path-prefix=ru"
    }
];

// элементы DOM
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');
const characterCard = document.querySelector('.character-card');
const errorMessage = document.querySelector('.error-message');
const loading = document.querySelector('.loading');
const noResults = document.querySelector('.no-results');

// функция поиска персонажа
function searchCharacter(searchTerm) {
    showLoading();
    
    setTimeout(() => {
        const searchLower = searchTerm.toLowerCase().trim();
        
        const foundCharacter = characters.find(char => 
            char.russianName.toLowerCase().includes(searchLower) ||
            char.name.toLowerCase().includes(searchLower)
        );
        
        hideAllSections();
        
        if (foundCharacter) {
            displayCharacter(foundCharacter);
        } else {
            noResults.classList.add('active');
        }
    }, 800);
}

// Функция отображения персонажа
function displayCharacter(character) {
    document.querySelector('.character-name').textContent = character.russianName;
    document.querySelector('.character-russian').textContent = character.name;
    document.querySelector('.character-species').textContent = character.species;
    document.querySelector('.character-age').textContent = character.age + (typeof character.age === 'number' ? ' лет' : '');
    document.querySelector('.character-personality').textContent = character.personality;
    document.querySelector('.character-first-appearance').textContent = character.firstAppearance;
    document.querySelector('.character-description').textContent = character.description;
    document.querySelector('.character-voice-actor').textContent = character.voiceActor;
    
    const characterImg = document.querySelector('.character-img');
    if (character.image) {
        characterImg.src = character.image;
        characterImg.alt = character.russianName;
    } else {
        characterImg.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik03NSA0MEM4NS4yODQzIDQwIDkzLjcgNDguNDE1NyA5My43IDU4LjdDOTMuNyA2OC45ODQzIDg1LjI4NDMgNzcuNCA3NSA3Ny40QzY0LjcxNTcgNzcuNCA1Ni4zIDY4Ljk4NDMgNTYuMyA1OC43QzU2LjMgNDguNDE1NyA2NC43MTU3IDQwIDc1IDQwWk03NSAxMDBDOTAuNDY0IDEwMCAxMDMgMTEyLjUzNiAxMDMgMTI4VjEzMEg0N1YxMjhDNDcgMTEyLjUzNiA1OS41MzYgMTAwIDc1IDEwMFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+Cg==';
        characterImg.alt = 'Изображение не найдено';
    }
    
    const familyList = document.querySelector('.character-family');
    familyList.innerHTML = '';
    
    if (character.family && character.family.length > 0) {
        character.family.forEach(member => {
            const familyMember = document.createElement('span');
            familyMember.className = 'family-member';
            familyMember.textContent = member;
            familyList.appendChild(familyMember);
        });
    } else {
        familyList.innerHTML = '<span class="family-member">Неизвестно</span>';
    }
    
    characterCard.classList.add('active');
}


function showLoading() {
    hideAllSections();
    loading.classList.add('active');
}

function hideAllSections() {
    characterCard.classList.remove('active');
    errorMessage.classList.remove('active');
    loading.classList.remove('active');
    noResults.classList.remove('active');
}

function showError() {
    hideAllSections();
    errorMessage.classList.add('active');
}

// Обработчики событий
searchBtn.addEventListener('click', () => {
    const searchTerm = searchInput.value;
    if (searchTerm.trim()) {
        searchCharacter(searchTerm);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = searchInput.value;
        if (searchTerm.trim()) {
            searchCharacter(searchTerm);
        }
    }
});

// Инициализация при загрузке
window.addEventListener('load', () => {
    searchCharacter('Гамбол');
});

// Обработка ошибок
window.addEventListener('error', showError);