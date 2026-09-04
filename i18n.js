(() => {
    const STORAGE_KEY = 'hvlong_portfolio_language';

    const messages = {
        vi: {
            hero_badge: 'Software Engineer / AI Solutions Engineer',
            hero_name: 'Hoàng Văn Long',
            hero_intro: 'Xin chào, mình là Long — hiện đang làm việc trong lĩnh vực Kỹ thuật phần mềm và Giải pháp Trí tuệ nhân tạo (AI) cho doanh nghiệp. Mình tập trung xây dựng, tối ưu hiệu năng và tích hợp các giải pháp AI vào những sản phẩm, hệ thống thực tế, hướng đến việc giải quyết các bài toán nghiệp vụ và tạo ra giá trị thực cho doanh nghiệp.',
            hero_contact: 'Liên hệ ngay',
            hero_activities: 'Xem hoạt động',
            hero_avatar_toggle: 'Chuyển đổi ảnh đại diện',
            hero_avatar_front_alt: 'Ảnh đại diện chính của Hoàng Văn Long',
            hero_avatar_back_alt: 'Ảnh đại diện thứ hai của Hoàng Văn Long',
            footer_text: 'Hoàng Văn Long ❤️',
            reload_home: 'Tải lại trang chủ',
            skills_software: 'Công nghệ phần mềm',
            skills_ai_vision: 'AI & Xử lý ảnh',
            skills_tools: 'Công cụ',
            loading: 'Đang tải...',
            counter_unavailable: 'Không thể kết nối máy chủ bộ đếm',
            zoom_project: 'Phóng to ảnh dự án',
            fullscreen_alt: 'Ảnh dự án phóng to',
            show_more: 'Xem thêm dự án',
            collapse: 'Thu gọn',
            timeline_tech: 'Giới thiệu & Rèn luyện',
            timeline_features: 'Thành tích nổi bật',
            timeline_result: 'Hoạt động & Kết quả',
            project_tech: 'Công nghệ',
            project_features: 'Tính năng nổi bật',
            project_result: 'Kết quả',
            view_github: 'Xem Code Github',
            fill_all: 'Vui lòng điền đầy đủ thông tin!',
            invalid_email: 'Vui lòng nhập địa chỉ email hợp lệ!',
            composing_email: 'Đang chuyển tới trang soạn email...',
            email_subject: (name) => `Liên hệ từ ${name} - Portfolio Hoàng Văn Long`,
            email_greeting: 'Xin chào Hoàng Văn Long,',
            sender_info: 'Thông tin người gửi:',
            sender_name: 'Họ tên',
            reply_email: 'Email phản hồi',
            email_footer: 'Tin nhắn này được soạn từ Portfolio Website.'
        },
        en: {
            hero_badge: 'Software Engineer / AI Solutions Engineer',
            hero_name: 'Hoang Van Long',
            hero_intro: 'Hi, I’m Long — currently working in Software Engineering and Artificial Intelligence (AI) solutions for businesses. I focus on building, optimizing performance, and integrating AI solutions into real-world products and systems to solve business challenges and create tangible value for organizations.',
            hero_contact: 'Contact Me',
            hero_activities: 'View Activities',
            hero_avatar_toggle: 'Switch profile photo',
            hero_avatar_front_alt: 'Primary profile photo of Hoang Van Long',
            hero_avatar_back_alt: 'Alternate profile photo of Hoang Van Long',
            footer_text: 'Hoang Van Long ❤️',
            reload_home: 'Reload homepage',
            skills_software: 'Software Technologies',
            skills_ai_vision: 'AI & Computer Vision',
            skills_tools: 'Tools',
            loading: 'Loading...',
            counter_unavailable: 'Unable to connect to the visitor counter server',
            zoom_project: 'Enlarge project image',
            fullscreen_alt: 'Enlarged project image',
            show_more: 'View more projects',
            collapse: 'Show less',
            timeline_tech: 'Overview & Development',
            timeline_features: 'Key Achievements',
            timeline_result: 'Activities & Outcomes',
            project_tech: 'Technologies',
            project_features: 'Key Features',
            project_result: 'Results',
            view_github: 'View Code on GitHub',
            fill_all: 'Please complete all required fields!',
            invalid_email: 'Please enter a valid email address!',
            composing_email: 'Opening the email composer...',
            email_subject: (name) => `Portfolio inquiry from ${name} - Hoang Van Long`,
            email_greeting: 'Hello Hoang Van Long,',
            sender_info: 'Sender information:',
            sender_name: 'Full name',
            reply_email: 'Reply email',
            email_footer: 'This message was composed from the Portfolio Website.'
        }
    };

    const textEn = {
        'Hoàng Văn Long': 'Hoang Van Long',
        'Hoàng Long': 'Hoang Long',
        'Tin nhắn đã gửi thành công!': 'Message sent successfully!',
        'Dự án': 'Projects',
        'Kỹ năng': 'Skills',
        'Hành trình': 'Journey',
        'Hoạt động nổi bật': 'Featured Activities',
        'Hoạt động Nổi bật': 'Featured Activities',
        'Liên hệ': 'Contact',
        'Đang tải...': 'Loading...',
        'Liên hệ ngay': 'Contact Me',
        'Xem hoạt động': 'View Activities',
        'Hệ thống bán đồ ăn vặt: giỏ hàng, thanh toán, admin quản lý. Áp dụng SOLID, Design Patterns.': 'A snack e-commerce system with cart, checkout, and admin management, built using SOLID principles and design patterns.',
        'Hệ thống Du học Huy Hoàng': 'Huy Hoàng Overseas Study System',
        'Quản lý hồ sơ du học tập trung, export báo cáo, tìm kiếm Elasticsearch.': 'Centralized study-abroad application management with report export and Elasticsearch-powered search.',
        'Hệ thống trích xuất thông tin thẻ sinh viên bằng Deep Learning & OpenCV.': 'A student ID information extraction system powered by Deep Learning and OpenCV.',
        'Ứng dụng thi trắc nghiệm trên Android với ngân hàng câu hỏi đa dạng và tính năng chấm điểm.': 'An Android quiz app featuring a diverse question bank and automatic scoring.',
        'Phần mềm quản lý chung cư: cư dân, căn hộ, phí dịch vụ. Xây dựng bằng Java Swing.': 'Apartment management software for residents, units, and service fees, built with Java Swing.',
        'Hệ thống điểm danh thông minh nhận diện khuôn mặt với React, TypeScript và Face-API.': 'A smart facial-recognition attendance system built with React, TypeScript, and Face-API.',
        'Xem chi tiết': 'View Details',
        'Xem thêm dự án': 'View more projects',
        'Học chương trình thpt tại THPT Kim Xuyên': 'High School Education at Kim Xuyên High School',
        'Kết quả học tập tốt, rèn luyện kỹ năng sống, đạo đức vững vàng, Tích cực tham gia các hoạt động ngoại khóa.': 'Achieved strong academic results, developed life skills and good character, and actively joined extracurricular activities.',
        'Xem thêm >>': 'View more >>',
        '2022 - Nay': '2022 - Present',
        'Học tập tại Đại học Công nghệ Đông Á': 'Studying at East Asia University of Technology',
        'GPA 3.0/4.0, đạt thành tích cao ở các cuộc thi nghiên cứu khoa học, Đoàn viên BCH đoàn trường tích cực tham gia các sự kiện của khoa/trường tổ chức.': 'GPA 3.0/4.0, strong achievements in scientific research competitions, and active participation in faculty and university events as a Youth Union executive member.',
        'Vị trí: Web Developer & Data Intern. Tham gia phát triển hệ thống và quản lý dữ liệu.': 'Role: Web Developer & Data Intern, contributing to system development and data management.',
        'Đại hội Đoàn Toàn quốc': 'National Youth Union Congress',
        'Vinh dự tham gia là đại biểu sinh viên tham dự đại hội. trao đổi và học hỏi kinh nghiệm giữa các đoàn viên đại biểu ưu tú.': 'Honored to attend as a student delegate, exchanging knowledge and experience with outstanding Youth Union representatives.',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy': 'Fire Prevention and Rescue Training',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy tại Cục cảnh sát phòng cháy chữa cháy và cứu nạn cứu hộ': 'Completed hands-on fire prevention, firefighting, and rescue training at the Fire and Rescue Police Department.',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy tại Cục cánh sát phòng cháy chữa cháy và cứu nạn cứu hộ': 'Completed hands-on fire prevention, firefighting, and rescue training at the Fire and Rescue Police Department.',
        'Sinh viên tình nguyện tham gia và hỗ trợ Hội chợ Xuân Chùa Định Quán 2025': 'Student Volunteer at the 2025 Định Quán Pagoda Spring Fair',
        'Tham gia các hoạt động tại hội chợ, hỗ trợ công tác chuẩn bị đồ tại các gian hàng.': 'Supported fair activities and helped prepare materials for event booths.',
        'Tham gia cuộc thi nghiên cứu khoa học "VietFuture"': 'Participated in the “VietFuture” Scientific Research Competition',
        'ham gia nghiên cứu, xây dựng ý tưởng và phát triển sản phẩm theo định hướng đổi mới sáng tạo, ứng dụng công nghệ vào giải quyết các vấn đề thực tiễn,': 'Conducted research, developed ideas, and built an innovation-driven product that applies technology to real-world challenges.',
        'Liên Hệ & Kết Nối': 'Contact & Connect',
        'Sẵn sàng thảo luận dự án, hợp tác. Liên hệ để trò chuyện!': 'Open to discussing projects and collaboration opportunities. Let’s connect!',
        'Gọi ngay': 'Call Now',
        'Liên hệ qua SMS': 'Contact via SMS',
        'Gửi tin nhắn': 'Send Message',
        'Để lại thông tin, tôi sẽ phản hồi nhanh!': 'Leave your details and I’ll get back to you soon!',
        'Hoàng Văn Long ❤️': 'Hoang Van Long ❤️',
        'Hoàng Văn Long Backend Developer / AI Engineer ❤️': 'Hoang Van Long — Backend Developer / AI Engineer ❤️',
        'Hoàng Văn Long Backend Developer❤️': 'Hoang Van Long — Backend Developer ❤️',
        'Công nghệ': 'Technologies',
        'Tính năng nổi bật': 'Key Features',
        'Kết quả': 'Results',
        'Title': 'Details'
    };

    const attributeEn = {
        'Chọn ngôn ngữ': 'Choose language',
        'Tổng số lượt mở trang thực tế': 'Total real page opens',
        'Tên của bạn...': 'Your name...',
        'Email...': 'Email...',
        'Nội dung...': 'Your message...',
        'Phóng to ảnh dự án': 'Enlarge project image',
        'Ảnh dự án phóng to': 'Enlarged project image'
    };

    const dataEn = {
        snack: {
            title: 'Snack Sales Fullstack',
            desc: 'A complete snack e-commerce website built with Java Spring Boot, allowing customers to place orders and administrators to manage the system.',
            tech: ['Java 17', 'Spring Boot', 'MySQL', 'Thymeleaf', 'Hibernate'],
            features: ['Role-based login and registration.', 'Shopping cart and cash-on-delivery checkout.', 'Statistical admin dashboard.'],
            result: 'Successfully deployed to Heroku.'
        },
        huyhoang: {
            title: 'Huy Hoàng Overseas Study System',
            desc: 'A CRM for managing study-abroad applications, report exports, search, and application status tracking.',
            tech: ['SQL Server', 'ReactJS', 'Spring Boot'],
            features: ['Manage student applications.', 'Automatically export PDF and Excel reports.', 'Elasticsearch-powered search.'],
            result: 'Reduced application processing time by 30%.'
        },
        'ai-vision': {
            title: 'AI Vision OCR',
            desc: 'A student ID information extraction system powered by Deep Learning and OpenCV.',
            tech: ['Python', 'OpenCV', 'Tesseract OCR', 'Flask'],
            features: ['Text-region detection.', 'Accurate Vietnamese OCR.', 'JSON extraction API.'],
            result: 'Achieved over 90% accuracy on EAUT student cards.'
        },
        quiz: {
            title: 'Android Quiz App',
            desc: 'An Android quiz application that helps users review knowledge through diverse question sets.',
            tech: ['Java', 'Android Studio', 'SQLite'],
            features: ['Friendly and easy-to-use interface.', 'Rich question bank.', 'Scoring and attempt-history review.'],
            result: 'Delivered a smooth experience across Android devices.'
        },
        apartment: {
            title: 'Apartment Management Software',
            desc: 'Comprehensive apartment management software for tracking residents, units, and service fees.',
            tech: ['Java Swing', 'JDBC', 'MySQL'],
            features: ['Manage resident and apartment information.', 'Calculate and collect service fees.', 'Revenue statistics and reports.'],
            result: 'Replaced manual management and streamlined operational workflows.'
        },
        smartstudent: {
            title: 'Smart Student Scan',
            desc: 'A facial-recognition attendance system that automates attendance tracking in educational environments.',
            tech: ['ReactJS', 'TypeScript', 'Tailwind CSS', 'Face-API.js', 'NodeJS'],
            features: ['Real-time face recognition.', 'Automatic attendance status recording.', 'Absence and attendance reports.'],
            result: 'Delivered a modern interface and fast recognition while reducing attendance and exam fraud.'
        },
        thpt: {
            title: 'Development Journey at Kim Xuyên High School',
            desc: 'An active student who regularly joined school and class activities, maintained strong discipline and conduct, studied seriously, and proactively pursued personal growth.',
            tech: ['Academic performance: Good to Excellent.', 'Good conduct throughout all three years.'],
            features: ['Actively participated in arts, sports, extracurricular, and community activities.'],
            result: 'Built a strong foundation in discipline and soft skills.'
        },
        eaut: {
            title: 'Study and Development at East Asia University of Technology',
            desc: 'As an Information Technology student, I have maintained a serious approach to study, strong discipline, and compliance with university regulations. I actively organize faculty and university events and participate in scientific research competitions, strengthening my responsibility, teamwork, and research mindset.',
            tech: ['Cumulative GPA: 3.0/4.0.', 'Conduct rating: Good/Excellent.', 'Administrative class secretary and University Youth Union member.', 'Programming Club member.', 'Soft Skills Club member.', 'Career Guidance and Business Partnership Club member.'],
            features: ['Recognized for strong Youth Union performance in the 2023–2024 academic year.', 'Award-winning participation in research competitions including SV.Startup, VietFuture, and Smart Data Challenge 2025.'],
            result: 'Built solid professional knowledge, maintained strong academic and conduct results, and gained achievements through activities and competitions while preparing for a Backend Web career.'
        },
        intern_huyhoang: {
            title: 'Web & Data Intern — Huy Hoàng',
            desc: 'Interned at Huy Hoàng Overseas Study Company, developing website interfaces and managing the student database system.',
            tech: ['Tech Stack: ReactJS, HTML5, CSS3, JavaScript, TypeScript, NodeJS.', 'Database & Tools: SQL Server, Draw.io.'],
            features: ['Designed website interfaces with interactive 3D elements.', 'Analyzed product requirements and designed database structures.', 'Managed, maintained, and secured student data.'],
            result: 'Successfully applied fullstack knowledge to a real project and optimized data-management workflows.'
        },
        doanhoi: {
            title: 'National Youth Union Congress',
            desc: 'Honored to attend as a student delegate, connecting with and learning from outstanding young representatives.',
            tech: ['Networking and professional exchange.'],
            features: ['Contributed ideas on digital transformation.'],
            result: 'Expanded my network and broadened my perspective.'
        },
        pccc: {
            title: 'Fire Prevention and Rescue Training',
            desc: 'Completed hands-on fire prevention, firefighting, and rescue training at the Fire and Rescue Police Department and learned essential safety skills.',
            tech: ['Basic fire prevention.', 'First aid for smoke inhalation.', 'Fire extinguisher operation.'],
            features: ['Hands-on firefighting practice.', 'Safe evacuation skills.'],
            result: 'Improved safety awareness and emergency response skills.'
        },
        hoicho: {
            title: 'Volunteer at the 2025 Định Quán Pagoda Spring Fair',
            desc: 'Supported the organization of the 2025 spring fair by preparing the venue, presenting culturally meaningful activities, and assisting community programs.',
            tech: ['Event organization and support skills.', 'Communication and teamwork skills.'],
            features: ['Supported preparation, coordination, and attendee guidance.', 'Participated in cultural and community activities.'],
            result: 'Strengthened responsibility, community awareness, and practical event-organization skills.'
        },
        cuocthi: {
            title: 'VietFuture Scientific Research Competition',
            desc: 'Developed ideas, researched solutions, and built an innovation-focused product that applies technology to real-world challenges for the VietFuture competition.',
            tech: ['Problem research and analysis.', 'Technology application for pressing real-world problems.', 'Project presentation and public-speaking skills.'],
            features: ['Developed the research idea and topic.', 'Built the product and presented results to the judging panel.'],
            result: 'Reached the final round and ranked in the Top 4 for applicability and innovation.'
        }
    };

    const textNodes = [];
    const attributeRecords = [];
    let activeViewTransition = null;
    let fallbackTransitionTimer = null;
    const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
    let savedLanguage = 'vi';
    try {
        savedLanguage = localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'vi';
    } catch (error) {
        console.warn('Language preference storage is unavailable:', error);
    }
    let currentLanguage = ['vi', 'en'].includes(requestedLanguage) ? requestedLanguage : savedLanguage;

    function captureTranslatableContent() {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentElement;
                if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
                if (parent.closest('.language-switcher, [data-i18n]') || parent.id === 'hero-intro') return NodeFilter.FILTER_REJECT;
                return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });

        while (walker.nextNode()) textNodes.push({ node: walker.currentNode, original: walker.currentNode.nodeValue });

        document.querySelectorAll('[title], [placeholder], [aria-label]').forEach((element) => {
            ['title', 'placeholder', 'aria-label'].forEach((attribute) => {
                if (element.hasAttribute(attribute)) {
                    attributeRecords.push({ element, attribute, original: element.getAttribute(attribute) });
                }
            });
        });
    }

    function translateRawText(rawText, language) {
        if (language === 'vi') return rawText;
        const core = rawText.trim();
        // HTML formatter có thể ngắt một câu qua nhiều dòng; chuẩn hóa khoảng trắng
        // giúp bản dịch vẫn khớp mà không phụ thuộc cách trình bày mã nguồn.
        const normalizedCore = core.replace(/\s+/g, ' ');
        const translation = textEn[core] || textEn[normalizedCore];
        if (!translation) return rawText;
        const leading = rawText.match(/^\s*/)?.[0] || '';
        const trailing = rawText.match(/\s*$/)?.[0] || '';
        return `${leading}${translation}${trailing}`;
    }

    function tFor(language, key, ...args) {
        const value = messages[language]?.[key] ?? messages.vi[key] ?? key;
        return typeof value === 'function' ? value(...args) : value;
    }

    function t(key, ...args) {
        return tFor(currentLanguage, key, ...args);
    }

    function localizeItem(key, originalItem) {
        if (currentLanguage === 'vi' || !dataEn[key]) return originalItem;
        return { ...originalItem, ...dataEn[key] };
    }

    function applyExplicitTranslations() {
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            element.textContent = t(element.dataset.i18n);
        });

        const attributeBindings = {
            'data-i18n-alt': 'alt',
            'data-i18n-aria-label': 'aria-label',
            'data-i18n-title': 'title'
        };

        Object.entries(attributeBindings).forEach(([dataAttribute, targetAttribute]) => {
            document.querySelectorAll(`[${dataAttribute}]`).forEach((element) => {
                element.setAttribute(targetAttribute, t(element.getAttribute(dataAttribute)));
            });
        });
    }

    function applyLanguage(language, persist = true) {
        const nextLanguage = language === 'en' ? 'en' : 'vi';
        if (persist && nextLanguage === currentLanguage && !activeViewTransition && !fallbackTransitionTimer) return;

        const updateContent = () => {
            currentLanguage = nextLanguage;
            document.documentElement.lang = currentLanguage;
            document.title = currentLanguage === 'en' ? 'Hoang Van Long - Developer Portfolio' : 'Hoàng Văn Long - Portfolio';

            textNodes.forEach(({ node, original }) => {
                if (node.isConnected) node.nodeValue = translateRawText(original, currentLanguage);
            });

            attributeRecords.forEach(({ element, attribute, original }) => {
                if (!element.isConnected) return;
                element.setAttribute(attribute, currentLanguage === 'en' ? (attributeEn[original] || original) : original);
            });

            applyExplicitTranslations();

            document.querySelectorAll('.language-btn').forEach((button) => {
                const active = button.dataset.lang === currentLanguage;
                button.classList.toggle('active', active);
                button.setAttribute('aria-pressed', String(active));
            });
            document.querySelectorAll('.language-switcher').forEach((switcher) => {
                switcher.classList.toggle('is-english', currentLanguage === 'en');
            });

            if (persist) {
                try {
                    localStorage.setItem(STORAGE_KEY, currentLanguage);
                } catch (error) {
                    console.warn('Unable to save language preference:', error);
                }
            }
            window.dispatchEvent(new CustomEvent('languagechange', { detail: { language: currentLanguage } }));
        };

        if (persist && typeof document.startViewTransition === 'function') {
            activeViewTransition?.skipTransition();
            const transition = document.startViewTransition(updateContent);
            activeViewTransition = transition;
            transition.finished.finally(() => {
                if (activeViewTransition === transition) activeViewTransition = null;
            });
        } else if (persist) {
            clearTimeout(fallbackTransitionTimer);
            document.body.classList.add('language-fading');
            fallbackTransitionTimer = setTimeout(() => {
                fallbackTransitionTimer = null;
                updateContent();
                requestAnimationFrame(() => document.body.classList.remove('language-fading'));
            }, 110);
        } else {
            updateContent();
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        captureTranslatableContent();
        document.querySelectorAll('.language-btn').forEach((button) => {
            button.addEventListener('click', () => applyLanguage(button.dataset.lang));
        });
        applyLanguage(currentLanguage, false);
    });

    window.i18n = {
        t,
        tFor,
        applyLanguage,
        localizeItem,
        get language() { return currentLanguage; }
    };
})();

