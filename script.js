// Инициализация Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand(); // Раскрываем на всё окно

// Имитация данных от твоих подписок
const mockData = {
    stories: [
        { id: 1, user: "alex_travel", img: "https://picsum.photos" },
        { id: 2, user: "kate_design", img: "https://picsum.photos" },
        { id: 3, user: "dev_notes", img: "https://picsum.photos" }
    ],
    posts: [
        {
            id: 1,
            author: "alex_travel",
            location: "Bali",
            contentImg: "https://picsum.photos",
            views: 1240,
            caption: "Лучший закат в моей жизни! 🌅"
        },
        {
            id: 2,
            author: "kate_design",
            location: "Studio",
            contentImg: "https://picsum.photos",
            views: 856,
            caption: "Работаю над новым UI-китом для Mini Apps."
        }
    ]
};

// Функция отрисовки сторис
function renderStories() {
    const storiesContainer = document.getElementById('stories');
    mockData.stories.forEach(story => {
        const div = document.createElement('div');
        div.className = 'story-item';
        div.innerHTML = `<img src="${story.img}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
        div.onclick = () => alert(`Открываем историю ${story.user}`);
        storiesContainer.appendChild(div);
    });
}

// Функция отрисовки ленты
function renderFeed() {
    const feed = document.getElementById('feed');
    mockData.posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post-card';
        postElement.innerHTML = `
            <div class="post-header" style="padding: 10px; display: flex; align-items: center; gap: 10px;">
                <div style="width:30px; height:30px; border-radius:50%; background:#ccc;"></div>
                <strong>${post.author}</strong>
            </div>
            <img src="${post.contentImg}" style="width:100%; display:block;">
            <div class="post-info" style="padding: 10px;">
                <div>❤️ 💬 ✈️</div>
                <div style="font-size: 0.8em; color: gray; margin: 5px 0;">Просмотров: ${post.views}</div>
                <div><strong>${post.author}</strong> ${post.caption}</div>
            </div>
        `;
        feed.appendChild(postElement);
    });
}

// Запуск функций при загрузке страницы
renderStories();
renderFeed();
