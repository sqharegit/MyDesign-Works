// Slideshow functionality
let currentSlideIndex = 0;
let slides, dots, slideInterval, slideshowContainer;

// Auto slideshow
function autoSlide() {
    currentSlideIndex++;
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    showSlide(currentSlideIndex);
}

// Show specific slide
function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

// Change slide with direction
function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

// Go to specific slide
function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

// Portfolio filtering functionality
let filterButtons, portfolioItems; // Will be initialized after DOM loads

// Modal functionality
let modal, closeModal;

// Design data for modal - Load from localStorage or use default
let designData = {
    'photoshop-1': {
        title: 'Creative Design',
        category: 'Adobe Photoshop',
        description: 'A stunning creative design showcasing advanced Photoshop techniques and artistic vision. This piece demonstrates mastery of digital design and creative expression.',
        image: 'adobe/dd.jpg'
    },
    'photoshop-2': {
        title: 'Monthly Design',
        category: 'Adobe Photoshop',
        description: 'Monthly design project featuring innovative concepts and modern design principles. This work showcases consistent creative output and design thinking.',
        image: 'adobe/nnew month.jpg'
    },
    'photoshop-3': {
        title: 'Easter Design',
        category: 'Adobe Photoshop',
        description: 'Festive Easter-themed design with vibrant colors and seasonal elements. This project demonstrates creative adaptation and thematic design skills.',
        image: 'adobe/Easter-Recovered.jpg'
    },
    'photoshop-4': {
        title: 'Birthday Design',
        category: 'Adobe Photoshop',
        description: 'Celebratory birthday design with dynamic composition and engaging visual elements. This piece showcases event-specific design expertise.',
        image: 'adobe/birthday.jpg'
    },
    'photoshop-5': {
        title: 'Joker Design',
        category: 'Adobe Photoshop',
        description: 'Dramatic Joker-themed artwork with bold colors and striking visual impact. This design demonstrates character-based creative expression.',
        image: 'adobe/JOKER.jpg'
    },
    'photoshop-6': {
        title: 'Creative Artwork',
        category: 'Adobe Photoshop',
        description: 'Original creative artwork showcasing artistic vision and technical Photoshop skills. This piece represents innovative design thinking and execution.',
        image: 'adobe/Untitled-1.jpg'
    },
    'figma-1': {
        title: 'Hero Section Design',
        category: 'Figma',
        description: 'Modern hero section design with compelling visual hierarchy and user engagement. This UI design focuses on creating impactful first impressions.',
        image: 'figma/Hero.png'
    },
    'figma-2': {
        title: 'Login Interface',
        category: 'Figma',
        description: 'Clean and intuitive login interface design with user-centered approach. This design prioritizes usability and modern aesthetic principles.',
        image: 'figma/login.png'
    },
    'figma-3': {
        title: 'Glass Card Design',
        category: 'Figma',
        description: 'Innovative glass card design with modern UI trends and visual effects. This design showcases contemporary interface design techniques.',
        image: 'figma/glass card.png'
    },
    'figma-4': {
        title: 'Gym Website Design',
        category: 'Figma',
        description: 'Comprehensive gym website design with fitness-focused user experience. This project demonstrates complete website design and user journey planning.',
        image: 'figma/gym site.png'
    },
    'figma-5': {
        title: 'Page Layout Design',
        category: 'Figma',
        description: 'Detailed page layout design with comprehensive content structure and visual hierarchy. This design showcases systematic layout planning and execution.',
        image: 'figma/page.png'
    },
    'figma-6': {
        title: 'Hero 1 Design',
        category: 'Figma',
        description: 'Dynamic hero section design with modern visual elements and engaging user interface. This design focuses on creating compelling first impressions and user engagement.',
        image: 'figma/hero 1.png'
    },
    'figma-7': {
        title: 'Hero 2 Design',
        category: 'Figma',
        description: 'Innovative hero section design with contemporary aesthetics and user experience principles. This design demonstrates advanced UI/UX design skills and creative vision.',
        image: 'figma/hero 2.png'
    },
    'figma-8': {
        title: 'Hero 3 Design',
        category: 'Figma',
        description: 'Modern hero section design with cutting-edge visual elements and exceptional user interface design. This design showcases innovative UI/UX concepts and creative excellence.',
        image: 'figma/hero 3.png'
    }
};

// Function to save design data to localStorage
function saveDesignData() {
    localStorage.setItem('portfolioDesigns', JSON.stringify(designData));
}

// Function to clear old localStorage data and reset to default
function resetDesignData() {
    localStorage.removeItem('portfolioDesigns');
    localStorage.removeItem('nextDesignId');
    // Reload the page to ensure fresh data
    window.location.reload();
}



// Open modal with design details
function openModal(designId) {
    console.log('Opening modal for design ID:', designId);
    console.log('Available design data keys:', Object.keys(designData));
    const data = designData[designId];
    console.log('Design data:', data);
    
    if (data) {
        const modalImg = document.getElementById('modalImg');
        const modalTitle = document.getElementById('modalTitle');
        const modalCategory = document.getElementById('modalCategory');
        const modalDescription = document.getElementById('modalDescription');
        const modalElement = document.getElementById('designModal');
        
        console.log('Modal elements found:', {
            modalImg: !!modalImg,
            modalTitle: !!modalTitle,
            modalCategory: !!modalCategory,
            modalDescription: !!modalDescription,
            modalElement: !!modalElement
        });
        
        if (modalImg && modalTitle && modalCategory && modalDescription && modalElement) {
            modalImg.src = data.image;
            modalTitle.textContent = data.title;
            modalCategory.textContent = data.category;
            modalDescription.textContent = data.description;
            
            console.log('Modal image set to:', data.image);
            
            modalElement.style.display = 'block';
            document.body.style.overflow = 'hidden';
        } else {
            console.error('Modal elements not found');
        }
    } else {
        console.error('No data found for design ID:', designId);
    }
}

// Close modal
function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}



// View full design functionality
function viewFullDesign() {
    const modalImg = document.getElementById('modalImg');
    if (!modalImg) {
        console.error('Modal image element not found');
        return;
    }
    
    const currentImageSrc = modalImg.src;
    
    console.log('View Full Design clicked');
    console.log('Modal image src:', currentImageSrc);
    console.log('Is Data URL:', currentImageSrc.startsWith('data:'));
    
    if (currentImageSrc) {
        // If it's a Data URL, create a new window with the image
        if (currentImageSrc.startsWith('data:')) {
            console.log('Opening Data URL in new window');
            const newWindow = window.open('', '_blank');
            if (newWindow) {
                newWindow.document.write(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>Full Design View</title>
                        <style>
                            body {
                                margin: 0;
                                padding: 20px;
                                background: #f5f5f5;
                                display: flex;
                                justify-content: center;
                                align-items: center;
                                min-height: 100vh;
                            }
                            img {
                                max-width: 100%;
                                max-height: 90vh;
                                object-fit: contain;
                                border-radius: 8px;
                                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                            }
                        </style>
                    </head>
                    <body>
                        <img src="${currentImageSrc}" alt="Full Design">
                    </body>
                    </html>
                `);
                newWindow.document.close();
                console.log('New window created successfully');
            } else {
                console.error('Failed to open new window - popup blocked?');
                alert('Popup blocked! Please allow popups for this site to view the full design.');
            }
        } else {
            console.log('Opening regular URL directly');
            window.open(currentImageSrc, '_blank');
        }
    } else {
        console.error('No image source found');
    }
}



// Smooth scrolling for navigation links
let navLinks;

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});



// Add fadeIn animation for filtered items
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);



// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Clear any old localStorage data to ensure correct designData is loaded
    localStorage.removeItem('portfolioDesigns');
    localStorage.removeItem('nextDesignId');
    
    // Initialize all DOM elements after they're loaded
    slides = document.querySelectorAll('.slide');
    dots = document.querySelectorAll('.dot');
    slideshowContainer = document.querySelector('.slideshow-container');
    navLinks = document.querySelectorAll('.nav-link');
    portfolioItems = document.querySelectorAll('.portfolio-item');
    filterButtons = document.querySelectorAll('.filter-btn');
    modal = document.getElementById('designModal');
    closeModal = document.querySelector('.close-modal');
    
    // Debug: Check if designData is properly loaded
    console.log('Design data loaded:', designData);
    console.log('Available design IDs:', Object.keys(designData));
    
    // Initialize slideshow functionality
    showSlide(0);
    slideInterval = setInterval(autoSlide, 5000);
    
    // Initialize modal event listeners
    closeModal.addEventListener('click', closeModalFunc);
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModalFunc();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunc();
        }
    });
    
    // Pause auto slideshow on hover
    slideshowContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    slideshowContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(autoSlide, 5000);
    });
    
    // Portfolio filtering functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (category === 'all' || itemCategory === category) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
    
    // Add hover effects for portfolio items
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effect for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe portfolio items for animation
    portfolioItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Apply typing effect to slide titles (optional enhancement)
    slides.forEach((slide, index) => {
        const title = slide.querySelector('h1');
        if (title && index === 0) {
            const originalText = title.textContent;
            setTimeout(() => {
                typeWriter(title, originalText, 50);
            }, 1000);
        }
    });
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});



// Add parallax effect to slideshow
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const slideshow = document.querySelector('.hero-slideshow');
    
    if (slideshow) {
        const rate = scrolled * -0.5;
        slideshow.style.transform = `translateY(${rate}px)`;
    }
});

// Add typing effect for slide content
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}


