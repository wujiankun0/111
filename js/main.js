// ===== 导航栏功能 =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// 切换移动端菜单
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// 点击导航链接后关闭菜单
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== 导航栏滚动效果 =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== 作品集过滤 =====
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 移除所有按钮的active类
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // 给当前按钮添加active类
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            // 添加淡出效果
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';

            setTimeout(() => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            }, 300);
        });
    });
});

// ===== 返回顶部按钮 =====
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== 滚动动画 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有需要动画的元素
document.querySelectorAll('.portfolio-item, .blog-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== 联系表单处理 =====
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // 获取表单数据
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = contactForm.querySelector('textarea').value;

    // 这里可以添加实际的表单提交逻辑
    // 例如使用 fetch API 发送到后端

    // 显示成功消息（示例）
    alert('感谢您的留言！我会尽快回复您。');

    // 重置表单
    contactForm.reset();
});

// ===== 添加打字效果（可选） =====
const heroTitle = document.querySelector('.hero-title');
const text = heroTitle.innerHTML;
let index = 0;

function typeWriter() {
    if (index < text.length) {
        heroTitle.innerHTML = text.substring(0, index + 1);
        index++;
        setTimeout(typeWriter, 50);
    }
}

// 取消注释下面的代码以启用打字效果
// heroTitle.innerHTML = '';
// typeWriter();

// ===== 添加视差效果 =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-card');

    parallaxElements.forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== 数字动画（统计卡片） =====
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '+';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// 当统计卡片进入视图时启动动画
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const h3 = entry.target.querySelector('h3');
            const targetValue = parseInt(h3.textContent);
            h3.textContent = '0+';
            animateValue(h3, 0, targetValue, 2000);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statObserver.observe(card);
});

// ===== 添加加载动画 =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== 作品集项目添加过渡效果 =====
portfolioItems.forEach(item => {
    item.style.transition = 'opacity 0.3s, transform 0.3s, display 0.3s';
});

// ===== 主题色切换（可选功能） =====
// 可以添加暗色模式切换功能
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

// 检查本地存储的主题设置
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// ===== 控制台欢迎信息 =====
console.log('%c欢迎来到我的作品集！', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c如果你对我的作品感兴趣，欢迎联系我！', 'color: #f093fb; font-size: 14px;');

// ===== 防止右键点击（可选，根据需要） =====
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// });

// ===== 添加鼠标跟随效果（可选） =====
let cursorDot = null;
let cursorOutline = null;

function initCursor() {
    // 创建光标元素
    cursorDot = document.createElement('div');
    cursorDot.style.cssText = `
        width: 8px;
        height: 8px;
        background: #667eea;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.15s ease;
        display: none;
    `;

    cursorOutline = document.createElement('div');
    cursorOutline.style.cssText = `
        width: 30px;
        height: 30px;
        border: 2px solid #667eea;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9998;
        transition: transform 0.15s ease;
        display: none;
    `;

    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);

    // 只在桌面设备上显示
    if (window.innerWidth > 768) {
        cursorDot.style.display = 'block';
        cursorOutline.style.display = 'block';
    }
}

// 取消注释以启用自定义光标
// initCursor();
// document.addEventListener('mousemove', (e) => {
//     if (cursorDot && cursorOutline) {
//         cursorDot.style.left = e.clientX + 'px';
//         cursorDot.style.top = e.clientY + 'px';
//         cursorOutline.style.left = (e.clientX - 15) + 'px';
//         cursorOutline.style.top = (e.clientY - 15) + 'px';
//     }
// });
