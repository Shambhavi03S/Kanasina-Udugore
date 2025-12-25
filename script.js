// Data for the different gift categories
const giftData = {
    timeless: {
        title: "Timeless Teachings",
        desc: "A soulful collection inspired by Ramayana, Mahabharata, and Bhagavad Gita — designed to bring inner peace and reflection into everyday life."
    },
    her: {
        title: "Her Little Joys",
        desc: "Thoughtful gifts, handcrafted bouquets, and gentle surprises curated to make her feel truly loved and celebrated."
    },
    him: {
        title: "His Quiet Strength",
        desc: "Minimal, meaningful gifts crafted for the men in your life — calm, grounded, and quietly powerful."
    },
    kids: {
        title: "Little Dreamers",
        desc: "A magical world of soft textures, gentle colors, and meaningful keepsakes designed for the little ones' first dreams."
    },
    glow: {
        title: "Glow & Ground",
        desc: "Hand-poured candles and sacred corners designed to help you slow down, breathe deeply, and find your center."
    },
    custom: {
        title: "Your Dream, Our Craft",
        desc: "Fully customised gifts created from your unique ideas, emotions, and intentions. We bring your vision to life."
    }
};

/**
 * Shows the detail view and hides the home screen
 * @param {string} category - The key from giftData
 */
function showDetail(category) {
    const data = giftData[category];
    const homeView = document.getElementById('home-view');
    const detailView = document.getElementById('detail-view');
    const detailContent = document.getElementById('detail-content');

    // 1. Hide Home, Show Details
    homeView.style.display = 'none';
    detailView.style.display = 'block';

    // 2. Inject Data
    detailContent.innerHTML = `
        <h2 style="color: var(--brown)">${data.title}</h2>
        <p>${data.desc}</p>
        <div style="margin-top: 30px;">
            <button class="back-btn" style="background: var(--blue-accent); color: white; border: none; padding: 12px 30px;">
                Enquire via WhatsApp
            </button>
        </div>
    `;

    // 3. Reset scroll to top
    window.scrollTo(0, 0);
}

/**
 * Returns to the main card grid
 */
function goBack() {
    document.getElementById('home-view').style.display = 'block';
    document.getElementById('detail-view').style.display = 'none';
    window.scrollTo(0, 0);
}