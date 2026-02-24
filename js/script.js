// Property Data
const properties = [
    {
        id: 1,
        title: "Modern 5 Marla Villa",
        location: "Khayaban-e-Sarwar, RYK",
        price: "1.25 Crore",
        bedrooms: 4,
        bathrooms: 5,
        area: "5 Marla",
        images: ["images/p1-1.jpg", "images/p1-2.jpg"],
        description: "A stunning modern villa with premium finishings, marble flooring, and extensive woodwork. Located in the heart of Khayaban-e-Sarwar."
    },
    {
        id: 2,
        title: "Luxury 10 Marla Estate",
        location: "Abu Dhabi Colony, RYK",
        price: "2.50 Crore",
        bedrooms: 6,
        bathrooms: 7,
        area: "10 Marla",
        images: ["images/p2-1.jpg", "images/p2-2.jpg"],
        description: "Elegant estate featuring a large lawn, spacious bedrooms, and a state-of-the-art kitchen. Perfect for large families."
    },
    {
        id: 3,
        title: "Commercial Corner Plot",
        location: "Canal View, RYK",
        price: "85 Lakh",
        type: "Commercial",
        area: "3 Marla",
        images: ["images/p3-1.jpg"],
        description: "Prime commercial location with high visibility. Ideal for plazas or retail shops."
    },
    {
        id: 4,
        title: "Royal 1 Kanal Mansion",
        location: "Khayaban-e-Sarwar, RYK",
        price: "4.80 Crore",
        bedrooms: 7,
        bathrooms: 8,
        area: "1 Kanal",
        images: ["images/p4-1.jpg"],
        description: "A palatial mansion with luxury amenities, servant quarters, and expansive garden. Truly a royal living experience."
    },
    {
        id: 5,
        title: "Budget-Friendly 3 Marla House",
        location: "Airport Road, RYK",
        price: "65 Lakh",
        bedrooms: 3,
        bathrooms: 3,
        area: "3 Marla",
        images: ["images/p5-1.jpg"],
        description: "Affordable housing without compromising on quality. Brand new construction near the airport."
    },
    {
        id: 6,
        title: "Elite Penthouse Apartment",
        location: "Commercial Area, RYK",
        price: "1.10 Crore",
        bedrooms: 3,
        bathrooms: 4,
        area: "2000 Sq Ft",
        images: ["images/p6-1.jpg"],
        description: "High-end penthouse with a city view, secure entrance, and premium fittings."
    }
];

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    window.addEventListener('scroll', function () {
        const nav = document.querySelector('#mainNav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Load Properties
    renderProperties();

    // Lead Form Handling
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            sendWhatsAppMessage();
        });
    }
});

function renderProperties() {
    const container = document.getElementById('properties-grid');
    if (!container) return;

    container.innerHTML = properties.map((prop, index) => `
        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="property-card h-100 glassmorphism rounded-4 overflow-hidden">
                <div class="card-img-wrapper">
                    <img src="${prop.images[0]}" alt="${prop.title}">
                    <div class="price-tag">${prop.price}</div>
                </div>
                <div class="p-4">
                    <h5 class="text-white mb-2">${prop.title}</h5>
                    <p class="small text-white-50 mb-3"><i class="fa-solid fa-location-dot text-primary me-2"></i>${prop.location}</p>
                    <div class="d-flex justify-content-between border-top border-secondary pt-3 mb-4">
                        <span class="small text-white-50"><i class="fa-solid fa-bed text-primary me-2"></i>${prop.bedrooms || '-'} Beds</span>
                        <span class="small text-white-50"><i class="fa-solid fa-bath text-primary me-2"></i>${prop.bathrooms || '-'} Baths</span>
                        <span class="small text-white-50"><i class="fa-solid fa-maximize text-primary me-2"></i>${prop.area}</span>
                    </div>
                    <button class="btn btn-outline-primary w-100 rounded-pill" onclick="viewPropertyDetails(${prop.id})">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function viewPropertyDetails(id) {
    const prop = properties.find(p => p.id === id);
    if (!prop) return;

    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <div class="row g-5">
            <div class="col-lg-6">
                <div id="propertyCarousel" class="carousel slide rounded-4 overflow-hidden shadow-lg" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        ${prop.images.map((img, i) => `
                            <div class="carousel-item ${i === 0 ? 'active' : ''}">
                                <img src="${img}" class="d-block w-100" alt="${prop.title}" style="height: 400px; object-fit: cover;">
                            </div>
                        `).join('')}
                    </div>
                    ${prop.images.length > 1 ? `
                        <button class="carousel-control-prev" type="button" data-bs-target="#propertyCarousel" data-bs-slide="prev">
                            <span class="carousel-control-prev-icon"></span>
                        </button>
                        <button class="carousel-control-next" type="button" data-bs-target="#propertyCarousel" data-bs-slide="next">
                            <span class="carousel-control-next-icon"></span>
                        </button>
                    ` : ''}
                </div>
            </div>
            <div class="col-lg-6">
                <h6 class="text-primary text-uppercase fw-bold mb-2">${prop.location}</h6>
                <h2 class="display-6 fw-bold text-white mb-3">${prop.title}</h2>
                <h3 class="text-primary mb-4">${prop.price}</h3>
                <p class="text-white-50 mb-4">${prop.description}</p>
                <div class="row g-3 mb-5">
                    <div class="col-4">
                        <div class="p-3 bg-white bg-opacity-5 rounded-3 text-center">
                            <i class="fa-solid fa-bed text-primary mb-2"></i>
                            <div class="small text-white-50">Bedrooms</div>
                            <div class="fw-bold">${prop.bedrooms || '-'}</div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="p-3 bg-white bg-opacity-5 rounded-3 text-center">
                            <i class="fa-solid fa-bath text-primary mb-2"></i>
                            <div class="small text-white-50">Bathrooms</div>
                            <div class="fw-bold">${prop.bathrooms || '-'}</div>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="p-3 bg-white bg-opacity-5 rounded-3 text-center">
                            <i class="fa-solid fa-maximize text-primary mb-2"></i>
                            <div class="small text-white-50">Area</div>
                            <div class="fw-bold">${prop.area}</div>
                        </div>
                    </div>
                </div>
                <div class="d-grid gap-3">
                    <a href="https://wa.me/923001234567?text=${encodeURIComponent('Hi, I\'m interested in ' + prop.title + ' at ' + prop.location)}" target="_blank" class="btn btn-primary py-3 rounded-pill fw-bold">Contact Agent on WhatsApp</a>
                </div>
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('propertyModal'));
    modal.show();
}

function sendWhatsAppMessage() {
    const name = document.getElementById('formName').value;
    const phone = document.getElementById('formPhone').value;
    const budget = document.getElementById('formBudget').value;
    const area = document.getElementById('formArea').value;
    const detail = document.getElementById('formMessage').value;

    const message = `*New Lead from Website*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Budget:* ${budget}\n*Area:* ${area}\n*Details:* ${detail}`;

    const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}
