const coursesData = {
    agropecuaria: {
        icon: '🐄',
        title: 'Técnico em Agropecuária',
        whatIs: 'O Técnico em Agropecuária é um profissional capacitado para atuar na produção agropecuária, combinando conhecimentos de agricultura e pecuária. Este profissional é responsável por gerenciar propriedades rurais, otimizar processos produtivos e garantir a sustentabilidade das atividades do campo.',
        whatDoes: 'Planeja, executa e gerencia atividades de produção agrícola e pecuária. Realiza o manejo de culturas, criação de animais, controle de pragas e doenças, além de administrar recursos humanos e materiais em propriedades rurais. Também atua na implementação de tecnologias para aumentar a produtividade e a qualidade dos produtos agropecuários.',
        duration: '3 anos',
        mode: 'Presencial / Integral',
        workload: '1.200 horas',
        topics: [
            'Produção Animal (Bovinos, Suínos, Aves)',
            'Cultivo de Grãos e Forragens',
            'Manejo de Pastagens',
            'Nutrição e Alimentação Animal',
            'Gestão de Propriedades Rurais',
            'Controle de Pragas e Doenças',
            'Agricultura Sustentável'
        ]
    },
    zootecnia: {
        icon: '🐴',
        title: 'Técnico em Zootecnia',
        whatIs: 'O Técnico em Zootecnia é um profissional especializado na criação, manejo e melhoramento de animais de produção. Focado exclusivamente na área animal, este técnico trabalha para maximizar a produtividade dos rebanhos, garantindo saúde, nutrição adequada e bem-estar animal.',
        whatDoes: 'Desenvolve e implementa programas de melhoramento genético animal, elabora dietas balanceadas para diferentes espécies, controla a reprodução através de inseminação artificial, monitora a saúde dos rebanhos, previne doenças e gerencia sistemas de produção animal (leite, carne, ovos). Também realiza análises de desempenho zootécnico e assessora produtores rurais.',
        duration: '3 anos',
        mode: 'Presencial / Integral',
        workload: '1.200 horas',
        topics: [
            'Melhoramento Genético Animal',
            'Nutrição e Alimentação de Rebanhos',
            'Sanidade e Bem-Estar Animal',
            'Reprodução e Inseminação Artificial',
            'Gestão de Sistemas de Produção Animal',
            'Bovinocultura de Corte e Leite',
            'Avicultura e Suinocultura',
            'Equideocultura e Criações Alternativas'
        ]
    },
    mineracao: {
        icon: '⛏️',
        title: 'Técnico em Mineração',
        whatIs: 'O Técnico em Mineração é um profissional qualificado para atuar na extração de minerais, desde a prospecção até o beneficiamento. Este técnico trabalha em minas, pedreiras e indústrias de mineração, sendo responsável por operações de lavra, segurança operacional e conformidade ambiental.',
        whatDoes: 'Realiza levantamentos topográficos e geológicos, planeja e executa operações de extração mineral (lavra a céu aberto e subterrânea), opera equipamentos de desmonte e transporte de minérios, supervisiona processos de beneficiamento mineral, implementa normas de segurança do trabalho, monitora impactos ambientais e desenvolve planos de recuperação de áreas degradadas pela mineração.',
        duration: '2,5 anos',
        mode: 'Presencial / Integral',
        workload: '1.100 horas',
        topics: [
            'Geologia e Prospecção Mineral',
            'Topografia Aplicada à Mineração',
            'Lavra e Desmonte de Rochas',
            'Beneficiamento de Minérios',
            'Segurança em Mineração',
            'Gestão Ambiental e Recuperação de Áreas',
            'Legislação Mineral',
            'Operação de Equipamentos de Mineração'
        ]
    }
};

const modal = document.getElementById('courseModal');
const closeButton = document.querySelector('.close-button');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const courseId = item.getAttribute('data-course');
        const course = coursesData[courseId];
        
        document.querySelector('.modal-icon').textContent = course.icon;
        document.querySelector('.modal-title').textContent = course.title;
        
        const descriptionHTML = `
            <div class="course-description">
                <div class="description-section">
                    <h4>O que é?</h4>
                    <p>${course.whatIs}</p>
                </div>
                <div class="description-section">
                    <h4>O que faz?</h4>
                    <p>${course.whatDoes}</p>
                </div>
            </div>
        `;
        document.querySelector('.modal-description').innerHTML = descriptionHTML;
        
        document.querySelector('.duration').textContent = course.duration;
        document.querySelector('.mode').textContent = course.mode;
        document.querySelector('.workload').textContent = course.workload;
        
        const topicsList = document.querySelector('.modal-topics');
        topicsList.innerHTML = '';
        course.topics.forEach(topic => {
            const li = document.createElement('li');
            li.textContent = topic;
            topicsList.appendChild(li);
        });
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

closeButton.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

document.querySelector('.cta-button').addEventListener('click', () => {
    document.getElementById('cursos').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

const observerOptions = {
    threshold: 0.3,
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

document.querySelectorAll('.gallery-item, .about-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

document.querySelectorAll('.enroll-button').forEach(button => {
    button.addEventListener('click', () => {
        alert('Obrigado pelo interesse! Em breve nossa equipe entrará em contato com você.');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

document.querySelectorAll('.circular-image').forEach(image => {
    image.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});
