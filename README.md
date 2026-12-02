# 🚀 Portfolio Website - Hoang Van Long

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Modern personal portfolio website with a beautiful, responsive interface and many interactive features**

[🌐 Demo Link](https://hvlonggg.github.io/Portfolio-HvLong/) | [📧 Contact](mailto:hvlongg@gmail.com) | [💼 LinkedIn](https://www.linkedin.com/in/hvlonggg/)

</div>
 🎯 Introduction

This personal portfolio website is designed in a modern, minimalist, and professional style. The website introduces myself, my completed projects, skills, educational journey, and notable activities.

### 🎨 Highlights:
- ✨ Elegant **Dark Mode** interface with Purple & Cyan gradient
- 🎭 Unique **3D Avatar Flip Animation** - Click to see the back
- 🖼️ **Detailed Modal** with photo gallery and fullscreen zoom function
- 🎢 **Infinite Slider** for outstanding activity
- 📊 **Visit Counter** with automatic incrementing and fixed storage
- 📧 **Contact Form** with direct email sending
- 📱 **Responsive Design** perfect on all devices

---

## ✨ Features

### 🏠 Homepage
- Hero section with 3D avatar flip

- Brief self-introduction
- Call-to-action buttons

### 💼 Projects

- Grid layout displaying projects
- Detailed Modal popup With:

- Fullscreen viewable photo gallery

- Information on technology used

- Featured features

- Github repository link
- "See more" button to expand the list

### 🛠️ Skills
- Skill classification by group:

- Backend Professional

- AI & Data Science

- Fullstack & Tools
- Unique icons and colors for each skill

### 🎓 Journey
- Visual timeline

- Key milestones in learning and work
- Detailed modals for each stage

### 🎉 Featured Activities
- Infinite slider with automatic scrolling
- Speed ​​can be accelerated using arrow buttons
- Displays important activities and events

### 📞 Contacts
- Social media linked cards with animation
- Message form integrated with email client
- Automatically opens Gmail/Outlook with entered content

### 📊 View counter
- Display number of visits
- Automatically increase each refresh
- Permanent storage using localStorage
-
## 🛠️ Technology used

### Frontend
![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

### Libraries & Tools
- **Font Awesome 6.4.0** - Icons
- **Google Fonts (Inter)** - Typography
- **Vanilla JavaScript** - No frameworks needed
- **CSS Grid & Flexbox** - Layout
- **CSS Variables** - Theming
- **Intersection Observer API** - Scroll animations
- **LocalStorage API** - Data persistence

### Design Patterns
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Progressive Enhancement** - Core features work everywhere
- ✅ **Semantic HTML** - Accessibility first
- ✅ **BEM Methodology** - CSS organization
- ✅ **Performance Optimization** - Fast loading time

---

## 📁 Folder structure

```
portfolio/
│
├── index.html              # Main page
├── styles.css              # Main stylesheet
├── script.js# JavaScript logic
├── README.md              # Documentation
│
├── images/                # Folder containing images
│      ├── avt.jpg          # Front avatar
│      ├── avt1.jpg        # Back avatar
│    ├── image copy.png    # Snack Sales project image
│    ├── Home_DuhocTaiWan.jpg
│    ├── Computer vision.jpg
│    ├── imgAndroid1.jpg
│    ├── imgApartment1.png
│    ├── imgSmartStudent.jpg
│    ├── THPT KIM XUYEN.jpg
│    ├── imgCNDA.jpg
│    ├── imgDHDBTQ.jpg
│    ├── imgSkPCCC.jpg
│    ├── imgSkHoicho.jpg
│    └── ... (other images)
│└── .gitignore              # Git ignore file
```
## 🚀 Installation & Usage

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)

- No additional installation required!

### Method 1: Run Directly
```bash
# Clone repository
git clone https://github.com/HvLonggg/portfolio.git

# Navigate to the folder

cd portfolio

# Open the index.html file using a browser

# Or use Live Server in VS Code
```

### Using Live Server (VS Code)
1. Install the "Live Server" extension

2. Right-click on `index.html`

3. Select "Open with Live Server"

4. The website will automatically open at `http://localhost:5500`
---
## 🤝 Contributions

All contributions are welcome! If you want to improve the project:

## 📧 Contact

<div align="center">

**Hoang Van Long** -  Developer

[![Email](https://img.shields.io/badge/Email-hvlongg@gmail.com-red?style=for-the-badge&logo=gmail&logoColor=white)](mailto:hvlongg@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hvlonggg-blue?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hvlonggg/)
[![GitHub](https://img.shields.io/badge/GitHub-HvLonggg-black?style=for-the-badge&logo=github&logoColor=white)](https://github.com/HvLonggg)
[![Facebook](https://img.shields.io/badge/Facebook-hvlonggg-blue?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/hvlonggg)

📱 **Phone:** 0364 892 903

</div>

---

## ⭐ Support the project

If you find this project helpful, please give it a ⭐ on GitHub!

<div align="center">

## 🚀 Deploy lên Vercel (giữ ảnh riêng tư khỏi GitHub)

Thư mục `images/` **không** được đưa lên GitHub (xem `.gitignore`), chỉ còn `images/placeholder.svg`.
Vì vậy hãy deploy bằng **Vercel CLI từ máy local** — CLI upload thẳng thư mục trên máy (theo `.vercelignore`),
nên website trên Vercel vẫn có đầy đủ ảnh.

```bash
# 1. Cài CLI (một lần) — cần Node.js
npm i -g vercel

# 2. Đăng nhập (mở trình duyệt để xác nhận)
vercel login

# 3. Tại thư mục dự án: tạo bản preview và liên kết project (lần đầu sẽ hỏi vài câu)
vercel
#   Set up and deploy? → Y
#   Which scope?       → tài khoản của bạn
#   Link to existing project? → N
#   Project name?      → portfolio-hvlong
#   In which directory is your code located? → ./
#   (Framework: Other — không có build command, output là thư mục gốc)

# 4. Đẩy lên production
vercel --prod
```

Mỗi lần cập nhật: sửa code → `vercel --prod`.

> ⚠️ **Không** dùng tính năng "Import Git Repository" của Vercel cho repo này: bản build từ GitHub sẽ không có ảnh.
> `vercel.json` đã cấu hình sẵn cache cho ảnh/JS/CSS và các header bảo mật.

---

### 🎉 Thank you for visiting!

**Made with ❤️ by Hoàng Văn Long**

</div>
