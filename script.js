document.addEventListener('DOMContentLoaded', () => {

    /* --- Image Loading --- */
    const heroSection = document.getElementById('hero');
    heroSection.style.backgroundImage = "url('assets/images/gimt_hero_bg.png')";
    
    document.getElementById('img-student-1').src = 'assets/images/student_nursing.png';
    document.getElementById('img-student-2').src = 'assets/images/student_mba.png';
    document.getElementById('img-student-3').src = 'assets/images/student_hm.png';


    /* --- UTM Parameter Parsing --- */
    function getUTMParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        return {
            source: urlParams.get('utm_source') || '',
            medium: urlParams.get('utm_medium') || '',
            campaign: urlParams.get('utm_campaign') || ''
        };
    }

    const utms = getUTMParameters();
    if(document.getElementById('utm_source')) document.getElementById('utm_source').value = utms.source;
    if(document.getElementById('utm_medium')) document.getElementById('utm_medium').value = utms.medium;
    if(document.getElementById('utm_campaign')) document.getElementById('utm_campaign').value = utms.campaign;

    /* --- Auto-select course based on URL slug/param --- */
    // Since this is a single page file, we check the query param `course` (e.g. ?course=bsc-nursing)
    // Or if they used standard hashes like #bsc-nursing
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    const courseSelect = document.getElementById('course');
    
    if (courseParam && courseSelect) {
        // Find matching option
        const options = Array.from(courseSelect.options);
        const match = options.find(opt => opt.value.toLowerCase().replace(/[\.\s]+/g, '-') === courseParam.toLowerCase());
        if (match) {
            courseSelect.value = match.value;
        }
    }


    /* --- WhatsApp Link Generation --- */
    function updateWhatsAppLinks() {
        const currentCourse = courseSelect.value || 'GIMT';
        const message = `Hello, I want to know more about ${currentCourse} admissions at GIMT.`;
        const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
        
        const desktopWaBtn = document.getElementById('whatsapp-btn');
        if (desktopWaBtn) desktopWaBtn.href = waUrl;
        
        const mobileWaBtn = document.getElementById('mobile-wa-btn');
        if (mobileWaBtn) mobileWaBtn.href = waUrl;
    }

    if (courseSelect) {
        courseSelect.addEventListener('change', updateWhatsAppLinks);
        updateWhatsAppLinks(); // Initialization
    }


    /* --- Form Submission Mock --- */
    const form = document.getElementById('admission-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Submitting...';
            btn.style.opacity = '0.8';
            
            // Mock API request
            setTimeout(() => {
                btn.innerText = 'Request Received!';
                btn.style.backgroundColor = '#25D366'; // Green success
                btn.style.color = 'white';
                setTimeout(() => {
                    form.reset();
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                }, 3000);
            }, 1000);
        });
    }

    /* --- "Know More / Apply" Buttons -> Scroll to Form & Select Course --- */
    const courseButtons = document.querySelectorAll('.course-apply-btn');
    courseButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const courseName = e.target.getAttribute('data-course');
            if (courseSelect && courseName) {
                courseSelect.value = courseName;
                updateWhatsAppLinks();
            }
            
            // Scroll to form nicely
            const formSection = document.getElementById('lead-form');
            if (formSection) {
                const headerOffset = 80;
                const elementPosition = formSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
                
                // Highlight form briefly to draw attention
                formSection.style.transition = 'transform 0.3s ease';
                formSection.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    formSection.style.transform = 'scale(1)';
                }, 300);
            }
        });
    });


    /* --- FAQs Accordion --- */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Close all others
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current
            item.classList.toggle('active');
        });
    });

});
