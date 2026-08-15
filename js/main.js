document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 2. GSAP Animations (Hero Load)
    gsap.from(".gsap-reveal", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out"
    });

    // 3. Animated Counters (using Intersection Observer)
    const counters = document.querySelectorAll('.counter');
    const observerOptions = { threshold: 0.5 };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-target'));
                
                let current = 0;
                const increment = finalValue / 100;
                const updateCounter = () => {
                    current += increment;
                    if (current < finalValue) {
                        target.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.innerText = finalValue.toLocaleString(); // Add commas
                    }
                };
                updateCounter();
                observer.unobserve(target); // Only animate once
            }
        });
    }, observerOptions);

    counters.forEach(counter => counterObserver.observe(counter));

    // 4. Chart.js Initialization for Land Use
    const ctx = document.getElementById('landUseChart');
    if(ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Residential', 'Commercial', 'Public/Institutional', 'Recreation/Green', 'Water Bodies'],
                datasets: [{
                    data: [45, 20, 15, 10, 10], // Note: Replace with real planning data
                    backgroundColor: ['#D4A373', '#E9C46A', '#2A9D8F', '#264653', '#457B9D'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
    }

    // 5. Contact Form Simulation
    const form = document.getElementById('feedbackForm');
    const successMsg = document.getElementById('formSuccess');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            form.style.display = 'none';
            successMsg.style.display = 'block';
            successMsg.style.color = 'green';
            successMsg.style.padding = '10px';
            successMsg.style.background = '#e6ffe6';
            successMsg.style.borderRadius = '5px';
        });
    }
});