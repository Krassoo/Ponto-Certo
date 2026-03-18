// API Base URL
const API_URL = 'http://localhost:3000/api';

// Load properties on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProperties();
    setupFormListener();
    setupScrollAnimations();
});

// Load properties from API
async function loadProperties() {
    try {
        const response = await fetch(`${API_URL}/properties`);
        const properties = await response.json();
        
        const propertiesList = document.getElementById('properties-list');
        propertiesList.innerHTML = '';
        
        if (properties.length === 0) {
            propertiesList.innerHTML = '<p class="loading">Nenhum ponto comercial disponível no momento.</p>';
            return;
        }
        
        properties.forEach(property => {
            const card = createPropertyCard(property);
            propertiesList.appendChild(card);
        });
    } catch (error) {
        console.error('Erro ao carregar imóveis:', error);
        document.getElementById('properties-list').innerHTML = 
            '<p class="loading">Erro ao carregar pontos comerciais. Tente novamente.</p>';
    }
}

// Create property card element
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    
    const icons = {
        'Aluga': '🏪',
        'Venda': '🏢',
        'Franquia': '📍',
        'Outro': '🏗️'
    };
    
    const icon = icons[property.type] || '🏢';
    
    card.innerHTML = `
        <div class="property-image">${icon}</div>
        <div class="property-content">
            <span class="property-type">${property.type}</span>
            <h3>${property.name}</h3>
            <p><strong>Localização:</strong> ${property.location}</p>
            <p><strong>Área:</strong> ${property.area} m²</p>
            <p><strong>Descrição:</strong> ${property.description}</p>
            <div class="property-price">R$ ${parseFloat(property.price).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <button class="cta-button" onclick="contactAboutProperty('${property.name}')">Interessado</button>
        </div>
    `;
    
    return card;
}

// Contact form submission
function setupFormListener() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        try {
            const response = await fetch(`${API_URL}/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
            } else {
                alert('Erro ao enviar mensagem. Tente novamente.');
            }
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            alert('Erro ao enviar mensagem. Verifique sua conexão.');
        }
    });
}

// Contact about specific property
function contactAboutProperty(propertyName) {
    const subjectSelect = document.getElementById('subject');
    const messageField = document.getElementById('message');
    const nameField = document.getElementById('name');
    
    messageField.value = `Gostaria de mais informações sobre o ponto comercial: ${propertyName}`;
    subjectSelect.value = 'aluguel';
    
    // Scroll to contact form
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.5s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe service cards and property cards
    document.querySelectorAll('.service-card, .property-card, .about-item').forEach(el => {
        observer.observe(el);
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add service card click interaction
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        console.log(`Serviço ${index + 1} selecionado`);
    });
});
