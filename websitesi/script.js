const content = document.getElementById('content');
const clickBtn = document.getElementById('clickBtn');

function createStars(container, count = 20) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.width = Math.random() * 4 + 2 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(star);
    }
}

function showFinalMessage() {
    const messageHTML = `
        <div class="message-container">
            <div class="final-message-3d">
                <div class="message-glow">🌟 KADİRİN ANNESİ OROSPU ! 🌟</div>
                <div class="stars"></div>
            </div>
        </div>
    `;
    
    content.innerHTML = messageHTML;
    
    // Yıldızları oluştur
    const starsContainer = document.querySelector('.stars');
    createStars(starsContainer, 30);
    
    // 3D hover efekti
    const message = document.querySelector('.final-message-3d');
    message.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) { // Sadece desktop'ta
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            message.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });
    
    message.addEventListener('mouseleave', () => {
        message.style.transform = 'rotateY(0deg) rotateX(0deg)';
        message.style.transition = 'all 0.5s ease';
    });
}

function handleClick() {
    // Butona tıklanınca 3D animasyonla kaybolsun
    clickBtn.style.transform = 'translateY(100px) rotateX(-90deg) scale(0.5)';
    clickBtn.style.opacity = '0';
    
    setTimeout(() => {
        showFinalMessage();
    }, 500);
}

// İlk tıklama eventini ekle
clickBtn.addEventListener('click', handleClick);

// Sayfa yüklendiğinde butona 3D efekti ekle
window.addEventListener('load', () => {
    clickBtn.style.animation = 'none';
    setTimeout(() => {
        clickBtn.style.animation = 'messageAppear 1s ease-out';
    }, 100);
});