# 🐾 Animal AI Hub – AI-Powered Animal Recognition & Prediction

An AI-powered web application that analyzes animal images and provides intelligent information about animal species, breed, estimated age, natural habitat, and lifespan.

Animal AI Hub combines Artificial Intelligence, image analysis, and a modern web interface to make animal identification and information discovery easier.

## 🚀 Project Overview

Animal AI Hub allows users to upload an animal image and receive AI-generated predictions and insights.

The platform also includes user authentication, personal search history, and an administrator dashboard for monitoring user activity and prediction analytics.

## ✨ Key Features

### 🐶 AI Animal Recognition
- Upload animal images for AI-powered analysis.
- Identify animal species and predicted breed.
- Estimate the animal's age.
- Display habitat and typical lifespan.
- Get additional animal information and confidence scores.

### 👤 User Management
- User registration and login.
- Secure authentication.
- Personal dashboard.
- View previous animal searches.

### 📊 Admin Dashboard
- Total registered users.
- Total animal searches.
- Recent search activity.
- Most searched animals and breeds.
- User activity monitoring.
- Interactive analytics and charts.

### 🔐 Security
- Authentication using Supabase.
- Role-based access control.
- Protected user and admin sections.
- Environment variables for sensitive configuration.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| TypeScript | Type-safe development |
| Tailwind CSS | UI styling |
| Shadcn UI | UI components |
| Vite | Development and build tool |
| Supabase | Backend and database |
| Supabase Edge Functions | Server-side AI integration |
| Gemini 2.5 Flash | AI image analysis |
| Recharts | Dashboard analytics |
| React Router | Page navigation |
| Lucide React | Icons |

## 📂 Project Structure

```text
animal-ai-hub/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ui/
│   │
│   ├── hooks/
│   │   ├── useAuth.tsx
│   │   └── use-toast.ts
│   │
│   ├── integrations/
│   │   └── supabase/
│   │
│   ├── lib/
│   │
│   ├── pages/
│   │   ├── Index.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AdminLogin.tsx
│   │   └── AdminDashboard.tsx
│   │
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
│
├── supabase/
│   ├── functions/
│   │   ├── predict-animal/
│   │   └── setup-admin/
│   │
│   ├── migrations/
│   └── config.toml
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/animal-ai-hub.git
```

### 2. Navigate to Project Directory

```bash
cd animal-ai-hub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the required Supabase configuration:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Configure the AI API key as a server-side secret for the Supabase Edge Function:

```text
LOVABLE_API_KEY=your_ai_gateway_api_key
```

Never expose private API keys or service-role keys in frontend code or commit them to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

### 6. Build for Production

```bash
npm run build
```

## 🔄 How It Works

1. User creates an account or logs in.
2. User uploads an animal image.
3. The image is sent to the AI prediction service.
4. The AI analyzes the image and generates structured information.
5. The application displays the animal prediction results.
6. Search information is stored for user history and dashboard analytics.
7. Administrators can monitor user activity and search statistics.

## 🎯 Project Objectives

- Apply AI to real-world animal image analysis.
- Make animal information easily accessible.
- Develop an interactive and user-friendly web application.
- Implement authentication and database integration.
- Provide analytics through an administrative dashboard.

## 🔮 Future Enhancements

- Improve animal breed classification accuracy.
- Add support for more animal species.
- Integrate a dedicated trained computer vision model.
- Add downloadable animal prediction reports.
- Introduce multilingual support.
- Improve prediction accuracy and confidence evaluation.

## 👨‍💻 Developer

**Sachin V**

AI & Technology Enthusiast | Web Developer

Interested in building innovative projects using Artificial Intelligence, Machine Learning, and modern web technologies.

---

⭐ If you find this project interesting, consider giving it a star!

**Built with curiosity, creativity, and technology.** 🐾
