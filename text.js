// 1. Dynamic Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Scroll Animation Observer (UI/UX)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// 3. Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Set theme on load
const savedTheme = localStorage.getItem('theme') || 'light';
htmlEl.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

// 4. Full Translation Dictionary (English / Marathi)
const translations = {
    en: {
        title: "Bal Gopal Govinda Pathak",
        brand_name: "Bal Gopal Govinda Pathak",
        brand_sub: "Est. 2016 · Mumbai",
        nav_about: "About",
        nav_gallery: "Gallery",
        nav_events: "Events",
        nav_registration: "Registration",
        nav_sponsors: "Sponsors",
        nav_contact: "Contact",
        nav_join: "Join Our Mandal",
        
        // Hero
        hero_eyebrow: "Janmashtami · Govinda Pathak",
        hero_title: "We climb higher for every handi.",
        hero_desc: "Bal Gopal Govinda Pathak is a Govinda mandal built on discipline, teamwork and devotion — training human pyramids that break the handi and carry forward a tradition older than any of us.",
        hero_btn1: "See Schedule",
        
        // About
        about_eyebrow: "Our Story",
        about_title: "Built pyramid by pyramid",
        about_sub1: "How we began",
        about_desc1: "Started in a Mumbai chawl courtyard in 2016. Ten years later, that courtyard practice has grown into a full mandal with its own training ground.",
        about_sub2: "What we train for",
        about_desc2: "Every pyramid is built on trust. Our members train year-round in balance and injury prevention — because reaching the handi safely matters.",
        about_sub3: "Why it matters to us",
        about_desc3: "Dahi Handi is our way of keeping the story of Krishna's mischief alive for another generation.",
        
        // Gallery & Events
        gallery_eyebrow: "Gallery",
        gallery_title: "Moments from the mandal",
        event_eyebrow: "Event Day",
        event_title: "Janmashtami schedule",
        
        // Registration
        reg_eyebrow: "Join The Mandal",
        reg_title: "Govinda member registration",
        form_name: "Full Name",
        form_dob: "Date of Birth",
        form_aadhaar: "Aadhaar Card Number",
        form_phone: "Phone Number",
        form_tshirt: "T-shirt Size (ex: 28, 30)",
        form_short: "Short Size (ex: 28, 30)",
        form_image: "Upload Passport Size Photo",
        form_submit: "Submit Registration",
        
        // Sponsors & Contact
        sponsor_eyebrow: "Gratitude",
        sponsor_title: "Our sponsors & donors",
        contact_eyebrow: "Get In Touch",
        contact_title: "Join or support the mandal"
    },
    mr: {
        title: "बाळ गोपाळ गोविंदा पथक",
        brand_name: "बाळ गोपाळ गोविंदा पथक",
        brand_sub: "स्थापना २०१६ · मुंबई",
        nav_about: "आमच्याबद्दल",
        nav_gallery: "गॅलरी",
        nav_events: "कार्यक्रम",
        nav_registration: "नोंदणी",
        nav_sponsors: "प्रायोजक",
        nav_contact: "संपर्क",
        nav_join: "मंडळात सामील व्हा",
        
        // Hero
        hero_eyebrow: "जन्माष्टमी · गोविंदा पथक",
        hero_title: "प्रत्येक हंडीसाठी आपण अधिक उंच चढतो.",
        hero_desc: "बाळ गोपाळ गोविंदा पथक हे शिस्त, संघकार्य आणि भक्तीवर उभे राहिलेले गोविंदा मंडळ आहे — मानवी मनोरे रचून हंडी फोडण्याची आपली जुनी परंपरा पुढे नेत आहे.",
        hero_btn1: "वेळापत्रक पहा",
        
        // About
        about_eyebrow: "आमची कहाणी",
        about_title: "मनोऱ्यातून उभे राहिलेले",
        about_sub1: "आमची सुरुवात",
        about_desc1: "२०१६ मध्ये मुंबईच्या एका चाळीच्या अंगणात सुरुवात झाली. दहा वर्षांनंतर, ते छोटे मंडळ आज स्वतःचे मैदान असलेल्या मोठ्या मंडळात रूपांतरित झाले आहे.",
        about_sub2: "आम्ही कशासाठी सराव करतो",
        about_desc2: "प्रत्येक मनोरा विश्वासावर उभा असतो. आमचे सदस्य वर्षभर समतोल आणि सुरक्षिततेचा सराव करतात — कारण हंडीपर्यंत सुरक्षित पोहोचणे महत्त्वाचे आहे.",
        about_sub3: "हे आमच्यासाठी का महत्त्वाचे आहे",
        about_desc3: "दहीहंडी म्हणजे श्रीकृष्णाच्या खोड्यांची कहाणी पुढच्या पिढीसाठी जिवंत ठेवण्याचा आमचा मार्ग आहे.",
        
        // Gallery & Events
        gallery_eyebrow: "गॅलरी",
        gallery_title: "मंडळाचे काही क्षण",
        event_eyebrow: "कार्यक्रमाचा दिवस",
        event_title: "जन्माष्टमीचे वेळापत्रक",
        
        // Registration
        reg_eyebrow: "मंडळात सामील व्हा",
        reg_title: "गोविंदा सदस्य नोंदणी",
        form_name: "पूर्ण नाव",
        form_dob: "जन्म तारीख",
        form_aadhaar: "आधार कार्ड क्रमांक",
        form_phone: "फोन क्रमांक",
        form_tshirt: "टी-शर्ट साईज (उदा: २८, ३०)",
        form_short: "शॉर्ट साईज (उदा: २८, ३०)",
        form_image: "पासपोर्ट साईज फोटो अपलोड करा",
        form_submit: "नोंदणी सबमिट करा",
        
        // Sponsors & Contact
        sponsor_eyebrow: "कृतज्ञता",
        sponsor_title: "आमचे प्रायोजक आणि देणगीदार",
        contact_eyebrow: "संपर्क साधा",
        contact_title: "मंडळात सामील व्हा किंवा मदत करा"
    }
};

const langToggle = document.getElementById('langToggle');
let currentLang = 'en';

langToggle.addEventListener('click', () => {
    // Swap the current language
    currentLang = currentLang === 'en' ? 'mr' : 'en';
    
    // Change the button text (if it's MR, the button should say EN to switch back)
    langToggle.textContent = currentLang === 'en' ? 'मराठी' : 'English';
    
    // Update all elements with a data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            // Check if the element contains HTML like <em> tags
            if (element.innerHTML.includes('<') && element.innerHTML.includes('>')) {
                element.innerHTML = translations[currentLang][key];
            } else {
                element.textContent = translations[currentLang][key];
            }
        }
    });
});