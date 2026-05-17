/* ============================================
   SCRIPT.JS - Landing Page Trần Lê Anh Tuấn
   Xử lý các hiệu ứng: Particles, Typewriter,
   Scroll Reveal, Navbar, Counter, Skill Bars
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Khởi tạo icons từ Lucide
    lucide.createIcons();

    // ===== 1. PARTICLES BACKGROUND =====
    // Tạo canvas vẽ các hạt sáng di chuyển làm nền
    initParticles();

    // ===== 2. NAVBAR: Đổi style khi scroll & Active link =====
    initNavbar();

    // ===== 3. MOBILE MENU TOGGLE =====
    initMobileMenu();

    // ===== 4. TYPEWRITER EFFECT =====
    // Hiệu ứng đánh máy các dòng text lặp lại
    initTypewriter();

    // ===== 5. SCROLL REVEAL =====
    // Hiện các element khi scroll vào viewport
    initScrollReveal();

    // ===== 6. COUNTER ANIMATION =====
    // Đếm số từ 0 lên giá trị mục tiêu
    initCounters();

    // ===== 7. SKILL BARS ANIMATION =====
    initSkillBars();

    // ===== 8. CONTACT FORM =====
    initContactForm();
});


/* ============================================
   1. PARTICLES BACKGROUND
   Sử dụng Canvas API để vẽ các hạt sáng nhỏ
   di chuyển ngẫu nhiên tạo hiệu ứng nền động
   ============================================ */
function initParticles() {
    const container = document.getElementById('particles-bg');
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let particles = [];
    const PARTICLE_COUNT = 50; // Số lượng hạt

    // Đặt kích thước canvas bằng kích thước cửa sổ
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Tạo 1 hạt với vị trí, tốc độ, kích thước ngẫu nhiên
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1
        };
    }

    // Khởi tạo mảng hạt
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle());
    }

    // Vòng lặp vẽ & cập nhật vị trí hạt mỗi frame
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            // Di chuyển hạt
            p.x += p.vx;
            p.y += p.vy;

            // Nếu hạt ra ngoài màn hình thì quay lại phía đối diện
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Vẽ hạt (hình tròn sáng)
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(108, 92, 231, ${p.opacity})`;
            ctx.fill();
        });

        // Vẽ đường nối giữa các hạt gần nhau (khoảng cách < 120px)
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    // Độ mờ tỷ lệ nghịch với khoảng cách
                    ctx.strokeStyle = `rgba(108, 92, 231, ${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }
    animate();
}


/* ============================================
   2. NAVBAR
   - Thêm class "scrolled" khi cuộn > 50px
   - Highlight link tương ứng section đang xem
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Đổi giao diện navbar khi scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Xác định section nào đang hiển thị trên viewport
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        // Gán class "active" cho link tương ứng
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}


/* ============================================
   3. MOBILE MENU
   Toggle hiển thị/ẩn menu trên mobile
   ============================================ */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
    });

    // Đóng menu khi click vào 1 link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
        });
    });
}


/* ============================================
   4. TYPEWRITER EFFECT
   Hiệu ứng gõ chữ lần lượt từng ký tự,
   xoá rồi gõ dòng tiếp theo, lặp vô hạn.
   ============================================ */
function initTypewriter() {
    const element = document.getElementById('typewriter');
    // Mảng các dòng text sẽ hiển thị luân phiên
    const texts = [
        'Sinh viên Công nghệ phần mềm',
        'Web Developer',
        'Đại học Công Thương',
        'Yêu thích lập trình & sáng tạo'
    ];
    let textIndex = 0;  // Dòng text hiện tại
    let charIndex = 0;  // Ký tự hiện tại đang gõ
    let isDeleting = false; // Đang xoá hay đang gõ

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            // Xoá từng ký tự
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Gõ từng ký tự
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        // Tốc độ gõ/xoá (ms)
        let speed = isDeleting ? 30 : 60;

        // Khi gõ xong 1 dòng → dừng 2 giây rồi bắt đầu xoá
        if (!isDeleting && charIndex === currentText.length) {
            speed = 2000;
            isDeleting = true;
        }
        // Khi xoá xong → chuyển sang dòng tiếp theo
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}


/* ============================================
   5. SCROLL REVEAL
   Sử dụng Intersection Observer API để theo dõi
   khi element có class "reveal" xuất hiện trong
   viewport → thêm class "visible" để kích hoạt
   animation CSS (fade-in + slide-up).
   ============================================ */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Ngừng theo dõi sau khi đã hiện (chỉ animate 1 lần)
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Kích hoạt khi element lộ 15% trong viewport
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}


/* ============================================
   6. COUNTER ANIMATION
   Đếm số từ 0 đến giá trị data-count.
   Sử dụng Intersection Observer để chỉ chạy
   khi stat-number xuất hiện trên màn hình.
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCount(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

// Hàm đếm số mượt mà từ 0 đến target
function animateCount(el, target) {
    let current = 0;
    const duration = 1500; // Thời gian đếm (ms)
    const stepTime = duration / target;

    const timer = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) {
            clearInterval(timer);
            // Thêm dấu "+" nếu giá trị >= 100
            el.textContent = target >= 100 ? target + '%' : target;
        }
    }, stepTime);
}


/* ============================================
   7. SKILL BARS
   Animate thanh progress bar khi scroll vào.
   Giá trị width lấy từ attribute data-width.
   ============================================ */
function initSkillBars() {
    const fills = document.querySelectorAll('.skill-fill');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.getAttribute('data-width');
                // Set width để CSS transition chạy hiệu ứng
                fill.style.width = width + '%';
                fill.classList.add('animate');
                observer.unobserve(fill);
            }
        });
    }, { threshold: 0.3 });

    fills.forEach(f => observer.observe(f));
}


/* ============================================
   8. CONTACT FORM
   Xử lý submit form (demo - chỉ hiển thị alert)
   ============================================ */
function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('formName').value;
        const email = document.getElementById('formEmail').value;
        const message = document.getElementById('formMessage').value;

        // Demo: Hiển thị thông báo thành công
        alert(`Cảm ơn ${name}! Tin nhắn của bạn đã được gửi thành công. 🎉`);
        form.reset();
    });
}
