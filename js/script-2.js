// ===== EFEITO DE SCROLL NO HEADER =====
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== SMOOTH SCROLL PARA LINKS INTERNOS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== ANIMAÇÃO DAS BARRAS DE PROGRESSO =====
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.Progresso');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const habilidadesSection = document.querySelector('.habilidades');
if (habilidadesSection) {
    observer.observe(habilidadesSection);
}

// ===== SEÇÃO DE GOSTOS (HOBBY E COMIDA) =====
let hobbySection = document.getElementById("hobbySection");
let comidaSection = document.getElementById("comidaSection");
let hobbyBtn = document.getElementById("hobbyBotao");
let comidaBtn = document.getElementById("comidaBotao");

function comida() {
    comidaSection.style.display = "flex";
    hobbySection.style.display = "none";
    comidaBtn.classList.add('active');
    hobbyBtn.classList.remove('active');
}

function hobby() {
    comidaSection.style.display = "none";
    hobbySection.style.display = "flex";
    hobbyBtn.classList.add('active');
    comidaBtn.classList.remove('active');
}

// Inicializar com hobby ativo
hobby();
