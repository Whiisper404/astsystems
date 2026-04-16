document.addEventListener('DOMContentLoaded', function() {
    // ---------- КАРУСЕЛЬ БАННЕРОВ ----------
    const carouselInner = document.getElementById('carouselInner');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    let items = document.querySelectorAll('.carousel-item');
    let totalItems = items.length;
    let currentIndex = 0;
    let autoSlideInterval;
    const autoDelay = 5000;

    function updateCarousel() {
        const offset = -currentIndex * 100;
        if (carouselInner) {
            carouselInner.style.transform = `translateX(${offset}%)`;
        }
        updateDots();
    }

    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, idx) => {
            if(idx === currentIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    }

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        for(let i = 0; i < totalItems; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if(i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                resetAutoSlide();
            });
            dotsContainer.appendChild(dot);
        }
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
        resetAutoSlide();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
        resetAutoSlide();
    }

    function startAutoSlide() {
        if (totalItems > 1) {
            autoSlideInterval = setInterval(nextSlide, autoDelay);
        }
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    if (prevBtn && nextBtn && carouselInner && totalItems > 0) {
        prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
        nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
        createDots();
        startAutoSlide();
    }

    // ---------- ОБНОВЛЕНИЕ ШАПКИ (имитация авторизации) ----------
    function updateHeaderAuth() {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
        const headerActions = document.getElementById('headerActions');
        
        if (!headerActions) return;
        
        if (currentUser) {
            if (currentUser.role === 'admin') {
                headerActions.innerHTML = `<a href="admin/index.html" class="action-link"><i class="fas fa-shield-alt"></i> Админ-панель</a><a href="#" class="action-link support" id="logoutBtnHeader">выйти</a>`;
            } else {
                headerActions.innerHTML = `<a href="dashboard.html" class="action-link"><i class="fas fa-user"></i> ${escapeHtml(currentUser.fullname)}</a><a href="#" class="action-link support" id="logoutBtnHeader">выйти</a>`;
            }
            const logoutBtn = document.getElementById('logoutBtnHeader');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    sessionStorage.removeItem('currentUser');
                    window.location.href = 'index.html';
                });
            }
        } else {
            headerActions.innerHTML = `<a href="login.html" class="action-link">войти</a><a href="support.html" class="action-link support">техподдержка</a>`;
        }
    }

    // ---------- ФОРМА ЗАЯВКИ (сохранение в localStorage) ----------
    const callbackForm = document.getElementById('callbackForm');
    if(callbackForm) {
        callbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = callbackForm.querySelector('input[placeholder="Ваше имя"]')?.value.trim();
            const email = callbackForm.querySelector('input[placeholder="Электронная почта"]')?.value.trim();
            const phone = callbackForm.querySelector('input[placeholder="Номер телефона"]')?.value.trim();
            
            if(!name || !email || !phone) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailPattern.test(email)) {
                alert('Введите корректный email');
                return;
            }
            
            // Сохраняем заявку в localStorage
            const applications = JSON.parse(localStorage.getItem('applications') || '[]');
            const newApp = {
                id: Date.now(),
                name: name,
                email: email,
                phone: phone,
                status: 'new',
                admin_comment: '',
                created_at: new Date().toISOString()
            };
            applications.push(newApp);
            localStorage.setItem('applications', JSON.stringify(applications));
            
            alert('Заявка отправлена! Менеджер свяжется с вами.');
            callbackForm.reset();
        });
    }
    // Функция для экранирования HTML
    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m];
        });
    }

    // Вызываем обновление шапки
    updateHeaderAuth();
});