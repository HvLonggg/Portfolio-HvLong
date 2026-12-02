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
            work_tech: 'Vai trò & Công nghệ',
            work_features: 'Công việc chính',
            work_result: 'Kết quả & Đóng góp',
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
            email_footer: 'Tin nhắn này được soạn từ Portfolio Website.',
            hero_status: 'Sẵn sàng cho cơ hội mới',
            stat_projects: 'Dự án ứng dụng',
            badge_thesis: 'Đồ án tốt nghiệp',
            badge_client: 'Dự án doanh nghiệp',
            stat_orgs: 'Tổ chức đồng hành',
            stat_tech: 'Công nghệ & công cụ',
            scroll_hint: 'Cuộn để khám phá',
            services_eyebrow: 'Dịch vụ & Năng lực',
            services_title: 'Giải pháp công nghệ trọn vẹn cho doanh nghiệp',
            services_sub: 'Từ phân tích nghiệp vụ, thiết kế hệ thống đến tích hợp AI — mỗi sản phẩm được xây dựng để vận hành ổn định và tạo ra giá trị đo lường được.',
            svc1_title: 'Full-stack Web',
            svc1_desc: 'Xây dựng hệ thống web hoàn chỉnh với React/Next.js, Spring Boot, NestJS, FastAPI — từ thiết kế CSDL đến triển khai Docker.',
            svc2_title: 'AI & Computer Vision',
            svc2_desc: 'Nhận diện khuôn mặt, OCR, dữ liệu xe tự hành và trợ lý AI dùng RAG — đưa mô hình vào sản phẩm chạy thực tế.',
            svc3_title: 'Tối ưu & Chuyển đổi số',
            svc3_desc: 'Số hóa quy trình sản xuất và tối ưu lập kế hoạch bằng Google OR-Tools, giúp doanh nghiệp vận hành dựa trên dữ liệu.',
            work_eyebrow: 'Hồ sơ chuyên môn',
            activities_eyebrow: 'Dấu ấn & Hoạt động',
            activities_sub: 'Những chương trình, sự kiện và cuộc thi góp phần rèn luyện tư duy dẫn dắt, tinh thần trách nhiệm và kỹ năng làm việc thực chiến.',
            chip_program: 'Chương trình',
            chip_event: 'Sự kiện',
            chip_skill: 'Kỹ năng',
            chip_volunteer: 'Tình nguyện',
            chip_research: 'Nghiên cứu',
            contact_eyebrow: 'Bắt đầu hợp tác',
            contact_sub: 'Bạn có ý tưởng, dự án hoặc vị trí phù hợp? Hãy để lại lời nhắn — tôi sẽ phản hồi trong thời gian sớm nhất.',
            phone_copied: 'Đã sao chép số điện thoại — hãy gọi từ điện thoại của bạn nhé!',
            contact_availability: 'Đang mở cho cơ hội hợp tác & việc làm',
            contact_phone: 'Điện thoại',
            contact_location: 'Việt Nam · GMT+7',
            contact_reply: 'Phản hồi nhanh qua Email & Zalo',
            copy_email: 'Sao chép email',
            copy_phone: 'Sao chép số điện thoại',
            copied: 'Đã sao chép vào bộ nhớ tạm!',
            copy_failed: 'Không thể sao chép, hãy thử lại',
            form_topic: 'Bạn quan tâm đến',
            topic_collab: 'Hợp tác dự án',
            topic_job: 'Cơ hội việc làm',
            topic_consult: 'Tư vấn giải pháp',
            topic_other: 'Khác',
            form_name: 'Họ và tên',
            form_email: 'Địa chỉ email',
            form_message: 'Nội dung tin nhắn',
            err_name: 'Vui lòng nhập tên của bạn',
            err_email: 'Email chưa hợp lệ',
            err_msg: 'Hãy viết vài dòng (tối thiểu 10 ký tự)',
            form_send: 'Gửi qua Gmail',
            form_mailto: 'Ứng dụng email',
            form_privacy: 'Thông tin chỉ dùng để phản hồi bạn, không chia sẻ cho bên thứ ba.',
            form_fix: 'Vui lòng kiểm tra lại các trường được đánh dấu',
            topic_label: 'Chủ đề',
            footer_tagline: 'Kiến tạo phần mềm & giải pháp AI mang lại giá trị thực cho doanh nghiệp.',
            footer_dragon: '🐉 Trò chuyện với Trợ lý Rồng',
            back_top: 'Lên đầu trang',
            cat_project: 'Dự án',
            cat_work: 'Kinh nghiệm',
            cat_timeline: 'Hành trình & Hoạt động'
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
            work_tech: 'Role & Tech Stack',
            work_features: 'Key Responsibilities',
            work_result: 'Impact & Contribution',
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
            email_footer: 'This message was composed from the Portfolio Website.',
            hero_status: 'Open to new opportunities',
            stat_projects: 'Applied projects',
            badge_thesis: 'Graduation thesis',
            badge_client: 'Client project',
            stat_orgs: 'Organizations',
            stat_tech: 'Technologies & tools',
            scroll_hint: 'Scroll to explore',
            services_eyebrow: 'Services & Expertise',
            services_title: 'End-to-end technology solutions for business',
            services_sub: 'From business analysis and system design to AI integration — every product is built to run reliably and deliver measurable value.',
            svc1_title: 'Full-stack Web',
            svc1_desc: 'Building complete web systems with React/Next.js, Spring Boot, NestJS and FastAPI — from database design to Docker deployment.',
            svc2_title: 'AI & Computer Vision',
            svc2_desc: 'Face recognition, OCR, autonomous-driving data and RAG-powered AI assistants — taking models into real products.',
            svc3_title: 'Optimization & Digital Transformation',
            svc3_desc: 'Digitizing production workflows and optimizing planning with Google OR-Tools so businesses run on data.',
            work_eyebrow: 'Professional Profile',
            activities_eyebrow: 'Highlights & Engagement',
            activities_sub: 'Programs, events and competitions that sharpened my leadership mindset, sense of ownership and hands-on teamwork.',
            chip_program: 'Program',
            chip_event: 'Event',
            chip_skill: 'Skills',
            chip_volunteer: 'Volunteer',
            chip_research: 'Research',
            contact_eyebrow: 'Let’s work together',
            contact_sub: 'Have an idea, a project or a suitable role? Leave a message — I’ll get back to you as soon as possible.',
            phone_copied: 'Phone number copied — call from your phone anytime!',
            contact_availability: 'Open to collaboration & job opportunities',
            contact_phone: 'Phone',
            contact_location: 'Vietnam · GMT+7',
            contact_reply: 'Quick replies via Email & Zalo',
            copy_email: 'Copy email',
            copy_phone: 'Copy phone number',
            copied: 'Copied to clipboard!',
            copy_failed: 'Could not copy, please try again',
            form_topic: 'I’m interested in',
            topic_collab: 'Project collaboration',
            topic_job: 'Job opportunity',
            topic_consult: 'Solution consulting',
            topic_other: 'Other',
            form_name: 'Full name',
            form_email: 'Email address',
            form_message: 'Your message',
            err_name: 'Please enter your name',
            err_email: 'Please enter a valid email',
            err_msg: 'Please write a few lines (at least 10 characters)',
            form_send: 'Send via Gmail',
            form_mailto: 'Email app',
            form_privacy: 'Your details are only used to reply to you and never shared.',
            form_fix: 'Please check the highlighted fields',
            topic_label: 'Topic',
            footer_tagline: 'Crafting software & AI solutions that deliver real business value.',
            footer_dragon: '🐉 Chat with the Dragon Assistant',
            back_top: 'Back to top',
            cat_project: 'Project',
            cat_work: 'Experience',
            cat_timeline: 'Journey & Activities'
        }
    };

    const textEn = {
        'Hoàng Văn Long': 'Hoang Van Long',
        'Hoàng Long': 'Hoang Long',
        'SmartAttendanceAI – Định danh sinh viên thông minh': 'SmartAttendanceAI – Smart Student Identification',
        'Bếp Việt – Family Meal Recommendation': 'Bếp Việt – Family Meal Recommendation',
        'EduQuiz – Nền tảng học & ôn thi theo học phần': 'EduQuiz – Module-based Learning & Exam Prep',
        'Snack Sales – Website bán đồ ăn vặt': 'Snack Sales – Snack E-commerce Website',
        'Website Du học Đài Loan – Huy Hoàng': 'Taiwan Study-Abroad Website – Huy Hoàng',
        'AI Vision OCR – Trích xuất văn bản từ thẻ': 'AI Vision OCR – Card Text Extraction',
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
        'Xem chi tiết': 'View Details',
        'Xem thêm dự án': 'View more projects',
        'Học chương trình thpt tại THPT Kim Xuyên': 'High School Education at Kim Xuyên High School',
        'Kết quả học tập tốt, rèn luyện kỹ năng sống, đạo đức vững vàng, Tích cực tham gia các hoạt động ngoại khóa.': 'Achieved strong academic results, developed life skills and good character, and actively joined extracurricular activities.',
        'Xem thêm >>': 'View more >>',
        '2022 - 08/2026': '2022 - 08/2026',
        'Tốt nghiệp Đại học Công nghệ Đông Á': 'Graduated from East Asia University of Technology',
        '04/2026 - Nay': '04/2026 - Present',
        '10/2026 - Nay': '10/2026 - Present',
        'AI in Action – Nhân tài AI thực chiến Vingroup': 'AI in Action – Vingroup AI Talent Program',
        'Học tại VinUniversity, nghiên cứu dữ liệu cho bài toán xe tự hành và thực tập dự án ADAS của VinFast.': 'Studying at VinUniversity, researching data for autonomous driving and interning on the VinFast ADAS project.',
        'GPA 2.95/4.0, đạt thành tích cao ở các cuộc thi nghiên cứu khoa học, Đoàn viên BCH đoàn trường tích cực tham gia các sự kiện của khoa/trường tổ chức.': 'GPA 2.95/4.0, strong achievements in scientific research competitions, and active participation in faculty and university events as a Youth Union executive member.',
        'Đại hội Đoàn Toàn quốc': 'National Youth Union Congress',
        'Vinh dự tham gia là đại biểu sinh viên tham dự đại hội. trao đổi và học hỏi kinh nghiệm giữa các đoàn viên đại biểu ưu tú.': 'Honored to attend as a student delegate, exchanging knowledge and experience with outstanding Youth Union representatives.',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy': 'Fire Prevention and Rescue Training',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy tại Cục cảnh sát phòng cháy chữa cháy và cứu nạn cứu hộ': 'Completed hands-on fire prevention, firefighting, and rescue training at the Fire and Rescue Police Department.',
        'Tham gia học tập trải nghiệm phòng cháy chữa cháy tại Cục cánh sát phòng cháy chữa cháy và cứu nạn cứu hộ': 'Completed hands-on fire prevention, firefighting, and rescue training at the Fire and Rescue Police Department.',
        'Sinh viên tình nguyện tham gia và hỗ trợ Hội chợ Xuân Chùa Định Quán 2025': 'Student Volunteer at the 2025 Định Quán Pagoda Spring Fair',
        'Tham gia các hoạt động tại hội chợ, hỗ trợ công tác chuẩn bị đồ tại các gian hàng.': 'Supported fair activities and helped prepare materials for event booths.',
        'Tham gia cuộc thi nghiên cứu khoa học "VietFuture"': 'Participated in the “VietFuture” Scientific Research Competition',
        'Đồ án tốt nghiệp: định danh sinh viên thông minh, điểm danh bằng nhận diện khuôn mặt. YOLOv8, FaceNet, ReactJS.': 'Graduation thesis: smart student identification with face-recognition attendance. YOLOv8, FaceNet, ReactJS.',
        'Web gợi ý món Việt & lên thực đơn gia đình, tích hợp trợ lý AI (RAG) hỗ trợ nấu ăn. React, FastAPI, PostgreSQL.': 'Vietnamese dish recommendations & family meal planning with a RAG-powered AI cooking assistant. React, FastAPI, PostgreSQL.',
        'Nền tảng học theo học phần với flashcard, game ôn luyện & thi trắc nghiệm. React, NestJS, PostgreSQL.': 'A module-based learning platform with flashcards, review games & quizzes. React, NestJS, PostgreSQL.',
        'Website tuyển sinh du học Đài Loan cho Công ty Huy Hoàng: tối ưu tuyển dụng online, tiếp cận ứng viên và quản lý hồ sơ tập trung.': 'A Taiwan study-abroad recruitment website for Huy Hoàng: online recruitment, candidate outreach, and centralized application management.',
        'Trích xuất văn bản tự động từ thẻ bằng OpenCV & OCR, trả dữ liệu có cấu trúc thay cho nhập tay.': 'Automated card text extraction with OpenCV & OCR, returning structured data instead of manual entry.',
        'Vị trí: Thực tập sinh & Kỹ sư lập trình. Phát triển website tuyển sinh du học và quản lý dữ liệu học viên.': 'Role: Intern & Software Engineer. Developed the study-abroad recruitment website and managed student data.',
        'Công ty Cổ phần Đầu tư Orit': 'Orit Investment Joint Stock Company',
        'Vị trí: Kỹ sư lập trình. Chuyển đổi số quản lý sản xuất cho Nhà máy Nhựa Đại Việt Ninh Bình, tối ưu lập kế hoạch sản xuất bằng OR-Tools.': 'Role: Software Engineer. Digitizing production management for Đại Việt Ninh Bình Plastics Factory and optimizing production planning with OR-Tools.',
        'Chương trình Nhân tài AI thực chiến Vingroup – AI in Action': 'Vingroup AI Talent Program – AI in Action',
        'Học tập tại VinUniversity, nghiên cứu dữ liệu xe tự hành và thực tập dự án ADAS của VinFast.': 'Studying at VinUniversity, researching autonomous driving data, and interning on the VinFast ADAS project.',
        'Tham gia nghiên cứu, xây dựng ý tưởng và phát triển sản phẩm theo định hướng đổi mới sáng tạo, ứng dụng công nghệ vào giải quyết các vấn đề thực tiễn.': 'Conducted research, developed ideas, and built an innovation-driven product that applies technology to real-world challenges.',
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
        'Ảnh dự án phóng to': 'Enlarged project image',
        'Mở menu điều hướng': 'Open navigation menu'
    };

    const dataEn = {
        snack: {
            title: 'Snack Sales Fullstack',
            desc: 'A complete snack e-commerce website built with Java Spring Boot, allowing customers to place orders and administrators to manage the system.',
            tech: ['Java 17', 'Spring Boot', 'MySQL', 'Thymeleaf', 'Hibernate'],
            features: ['Role-based login and registration.', 'Shopping cart and cash-on-delivery checkout.', 'Statistical admin dashboard.'],
            result: 'Successfully deployed to Heroku.'
        },
        smartattendance: {
            title: 'SmartAttendanceAI – Smart Student Identification System',
            desc: 'Graduation thesis: automated student attendance through webcam-based face recognition, replacing roll calls and card scans, preventing proxy attendance, and enabling transparent, real-time attendance management.',
            tech: ['Python', 'YOLOv8', 'FaceNet', 'OpenCV', 'FastAPI', 'ReactJS', 'SQL Server'],
            features: ['YOLOv8 detects faces, while FaceNet extracts embeddings and matches them using Cosine Similarity.', 'New students only need to register their face — no model retraining required.', 'Students can test their Face ID directly in the system; lecturers monitor and adjust attendance when needed.', 'Role-based access for Admin, Lecturer, and Student, with statistics dashboards and results stored in SQL Server.'],
            result: 'About 95% face detection accuracy, with each recognition taking only 1–2.5 seconds on a standard CPU without a dedicated GPU.'
        },
        familymeal: {
            title: 'Family Meal Recommendation (Bếp Việt)',
            desc: 'A full-stack web app that recommends Vietnamese dishes and plans weekly family meals, taking the guesswork out of “what should we eat today?” and automatically scaling ingredients to the number of diners.',
            tech: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'RAG (BM25 + Gemini Embedding)', 'Docker'],
            features: ['Bếp Việt AI Assistant: understands Vietnamese questions (with or without diacritics) using a 69-intent classifier, responding in under 1 ms.', 'Hybrid RAG (BM25 + Gemini vectors) searches the recipe library, answers with cited sources, and remembers conversation context.', 'Hands-free, step-by-step cooking guidance with AI voice.', 'Family meal suggestions, weekly menus, nutrition mode, and a vegetarian calendar.', 'Google sign-in and OTP password recovery.'],
            result: 'Turns family meal planning from guesswork into a plan: diverse dishes, balanced nutrition, ingredients prepared for actual needs, and an AI assistant always ready in the kitchen.'
        },
        eduquiz: {
            title: 'EduQuiz',
            desc: 'An online learning platform organized by course modules, combining flashcards and multiple-choice exams to support class learning, exam and certification prep, and personal study material creation.',
            tech: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker'],
            features: ['Module-based learning: content organized by course module, following the subject curriculum.', 'Multiple study modes: Flashcard, Learn, Test, Match, and spaced repetition.', 'Game-based review mode that makes studying more engaging.', 'Listening and dictation practice to build listening and spelling skills.', 'Timed multiple-choice exams with scoring and explanations.', 'Admin dashboard for user, role, moderation, and audit log management.'],
            result: 'More effective exam and certification prep through flashcards, review games, and self-created study materials.'
        },
        huyhoang: {
            title: 'Taiwan Study-Abroad Website – Huy Hoàng Overseas Study',
            desc: 'A real-world project for Huy Hoàng Overseas Study: a Taiwan study-abroad recruitment website that optimizes online candidate recruitment, presents complete information on programs, schools, and scholarships, and helps the company reach prospective candidates faster. It also includes a centralized application management system for the counseling team.',
            tech: ['ReactJS', 'Spring Boot', 'SQL Server', 'Elasticsearch'],
            features: ['Clear presentation of Taiwan study programs, schools, and scholarships.', 'Quick contact channels connecting candidates with counselors.', 'Centralized application management with per-application status tracking.', 'Fast Elasticsearch search and PDF/Excel report export.'],
            result: 'Expanded candidate reach through the website and reduced application processing time by 30%.'
        },
        'ai-vision': {
            title: 'AI Vision OCR – Card Text Extraction',
            desc: 'An automated text extraction system for cards (student IDs, business cards) built with Computer Vision: it detects text regions, performs Vietnamese OCR, and returns structured data instead of relying on manual entry.',
            tech: ['Python', 'OpenCV', 'Tesseract OCR', 'Flask'],
            features: ['Accurately detects and crops text regions on cards.', 'Image preprocessing for clearer, more accurate Vietnamese OCR.', 'API returns JSON results that are easy to integrate into other systems.'],
            result: 'Over 90% accuracy on EAUT student cards.'
        },
        eaut: {
            title: 'Study & Graduation at East Asia University of Technology (2022 – 08/2026)',
            desc: 'As an Information Technology student, I maintained a serious approach to study, strong discipline, and compliance with university regulations. I actively organized faculty and university events and took part in scientific research competitions, strengthening my sense of responsibility, teamwork, and research mindset.',
            tech: ['Cumulative GPA: 2.95/4.0.', 'Conduct rating: Good/Excellent.', 'Administrative class secretary and University Youth Union member.', 'Programming Club member.', 'Soft Skills Club member.', 'Career Guidance and Business Partnership Club member.'],
            features: ['Defended the graduation thesis “Smart Student Monitoring and Identification System Using YOLO” (06/2026).', 'Received a volunteer certificate for supporting the 9th National Congress of the Vietnam Youth Federation (12/2024).', 'Recognized for strong Youth Union performance in the 2023–2024 academic year.', 'Award-winning participation in research competitions including SV.Startup, VietFuture, and Smart Data Challenge 2025.'],
            result: 'Built solid professional knowledge with strong academic and conduct results, earned awards through activities and competitions, graduated in Information Technology in 08/2026, and continue growing toward Software Engineering & AI.'
        },
        intern_huyhoang: {
            title: 'Intern & Software Engineer – Huy Hoàng Overseas Study',
            desc: 'Started as an intern and continued as a software engineer at Huy Hoàng Overseas Study Company, responsible for developing the Taiwan study-abroad recruitment website and managing the student database system.',
            tech: ['Tech Stack: ReactJS, HTML5, CSS3, JavaScript, TypeScript, NodeJS.', 'Database & Tools: SQL Server, Draw.io.'],
            features: ['Designed website interfaces with interactive 3D elements.', 'Analyzed product requirements and designed database structures.', 'Managed, maintained, and secured student data.'],
            result: 'Successfully applied full-stack knowledge to a real project and optimized data-management workflows.'
        },
        orit: {
            title: 'Software Engineer – Orit Investment Joint Stock Company',
            desc: 'Contributing to the digital transformation of production at Đại Việt Ninh Bình Plastics Factory: digitizing production data capture so management can monitor operations centrally and see the real-time status of every production stage, replacing fragmented manual records.',
            tech: ['Tech Stack: JavaScript, Next.js, SQL Server, Google OR-Tools.', 'Role: Software Engineer – module development & project documentation.'],
            features: ['Developed production management modules that capture output, progress, and operational data for each production stage.', 'Built an automated production planning module that uses OR-Tools to optimize order allocation to individual machines.', 'Worked with FPT IS and the client EVN on an internal platform software project for field data collection.', 'Wrote business process documentation, test plans, and deployment and handover documents for the project.'],
            result: 'Helped move production data from paper to a centralized system, shortening planning time and improving machine utilization, while gaining experience working directly with large enterprise clients.'
        },
        vinai: {
            title: 'AI in Action – Vingroup AI Talent Training Program',
            desc: 'Selected for Vingroup’s hands-on AI Talent Training Program, studying at VinUniversity. The program ties training to real business problems, focusing on data and AI for VinFast autonomous vehicles.',
            tech: ['Role: Program trainee & ADAS project intern – VinFast.', 'Training institution: VinUniversity – Vingroup.', 'Focus areas: Computer Vision, autonomous driving data, and Advanced Driver Assistance Systems (ADAS).'],
            features: ['Researching, processing, and analyzing data for VinFast autonomous driving problems.', 'Interning on VinFast’s research and development project for Advanced Driver Assistance Systems (ADAS) and autonomous vehicles.'],
            result: 'Gaining hands-on exposure to enterprise-grade AI development processes, applied directly to core technology challenges in the smart automotive industry.'
        },
        thpt: {
            title: 'Development Journey at Kim Xuyên High School',
            desc: 'An active student who regularly joined school and class activities, maintained strong discipline and conduct, studied seriously, and proactively pursued personal growth.',
            tech: ['Academic performance: Good to Excellent.', 'Good conduct throughout all three years.'],
            features: ['Actively participated in arts, sports, extracurricular, and community activities.'],
            result: 'Built a strong foundation in discipline and soft skills.'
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

