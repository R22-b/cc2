# GradeMaster Dashboard

**Premium Student Grading System with Real-Time Analytics**

![GradeMaster Dashboard](https://via.placeholder.com/1200x600/1a1a2e/7f5af0?text=GradeMaster+Dashboard)

## 🚀 Overview

GradeMaster is a cutting-edge, dark-themed student grading dashboard designed for educators and administrators. Built with Flask and modern JavaScript, this application provides a seamless interface for managing student records, tracking grades across multiple subjects, and visualizing performance metrics in real-time.

## ✨ Features

- **Real-Time Grade Management**: Edit student grades directly in the table with instant updates
- **Student CRUD Operations**: Add, edit, and delete student records with a sleek modal interface
- **Advanced Search & Filtering**: Search by name/email and filter by subject performance
- **Comprehensive Analytics**: View class averages, student counts, and performance trends
- **Responsive Design**: Fully responsive layout that works on desktop and tablet devices
- **Premium Dark Theme**: Modern glassmorphism UI with vibrant accent colors
- **Data Persistence**: All changes are saved to the server (in-memory for this demo)
- **Intuitive UX**: Smooth animations, hover effects, and micro-interactions

## 🛠 Tech Stack

### Backend
- **Python 3.9+**
- **Flask 2.3.2** (Web Framework)
- **Gunicorn** (Production WSGI Server)
- **Jinja2** (Templating Engine)

### Frontend
- **Vanilla JavaScript (ES6+)**
- **HTML5 & CSS3**
- **Google Fonts (Inter)** for typography
- **Font Awesome 6** for icons

### Development Tools
- **VS Code** (Recommended IDE)
- **Python Virtual Environment**
- **Modern Browser** (Chrome/Firefox/Safari)

## 📦 Installation

### Prerequisites
- Python 3.9 or higher
- pip (Python package manager)

### Setup Instructions

1. **Clone the repository** (or download the project files):
   ```bash
   git clone https://github.com/yourusername/grademaster-dashboard.git
   cd grademaster-dashboard
   ```

2. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**:
   ```bash
   python main.py
   ```

5. **Access the dashboard**:
   Open your browser and navigate to:
   ```
   http://localhost:8080
   ```

## 🚀 Deployment

### Local Development
The application is configured to run on port 8080 by default. Use the following command:
```bash
python main.py
```

### Production Deployment
For production deployment (e.g., Google Cloud, Heroku, Render):

1. **Create `app.yaml`** (for Google App Engine):
   ```yaml
   runtime: python39
   entrypoint: gunicorn -b :$PORT main:app
   ```

2. **Deploy using gcloud CLI**:
   ```bash
   gcloud app deploy
   ```

3. **For other platforms**, ensure you:
   - Set the `PORT` environment variable
   - Use Gunicorn as the production server
   - Configure proper static file serving

## 🎯 Usage Guide

### Dashboard Overview
- **Student Table**: Displays all students with their grades across subjects
- **Statistics Panel**: Shows class average and total student count
- **Search Bar**: Filter students by name or email
- **Subject Filter**: Filter students based on performance in specific subjects
- **Add Student Button**: Opens modal to add new students

### Editing Grades
1. Click on any grade cell to edit it
2. Enter a new value (0-100)
3. Press Enter or click away to save automatically
4. Invalid values will be reverted

### Adding Students
1. Click the "Add Student" button
2. Fill in the student details in the modal form
3. Click "Save" to add the student to the system

### Editing Students
1. Click the edit (pencil) icon on any student row
2. Modify the details in the modal form
3. Click "Save" to update the student record

### Deleting Students
1. Click the delete (trash) icon on any student row
2. Confirm the deletion in the confirmation dialog

## 📊 Sample Data
The application comes pre-loaded with realistic sample data for 8 students across 5 subjects:
- Math
- Science
- Literature
- History
- Art

## 🎨 Design System

### Color Palette
- **Primary**: #7f5af0 (Violet)
- **Secondary**: #2cb67d (Emerald)
- **Background**: #16161a (Dark)
- **Surface**: #242629 (Darker)
- **Text**: #fffffe (Off-white)
- **Accent**: #72d6ff (Cyan)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold)

### UI Components
- **Glassmorphism Cards**: With backdrop-filter blur for depth
- **Animated Buttons**: With hover and active states
- **Smooth Transitions**: For modals, tooltips, and interactive elements
- **Responsive Grid**: Adapts to different screen sizes
- **Micro-interactions**: Subtle animations for user feedback

## 🔧 API Endpoints

| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|--------------|----------|
| `/` | GET | Render dashboard | - | HTML |
| `/api/students` | GET | Get all students | - | JSON |
| `/api/students` | POST | Add new student | Student data | JSON |
| `/api/students/<id>` | PUT | Update student | Updated fields | JSON |
| `/api/students/<id>` | DELETE | Delete student | - | JSON |

## 📂 Project Structure

```
grademaster-dashboard/
├── main.py                # Flask application entry point
├── requirements.txt       # Python dependencies
├── static/
│   ├── css/
│   │   └── style.css      # Premium dark theme styles
│   └── js/
│       └── dashboard.js   # Core application logic
├── templates/
│   └── dashboard.html     # Main dashboard template
├── script.js              # Additional JavaScript utilities
└── README.md              # Project documentation
```

## 🛡 Security Considerations

While this demo uses in-memory storage for simplicity, in a production environment you should:
1. Implement proper authentication (e.g., Flask-Login)
2. Add input validation and sanitization
3. Use HTTPS for all communications
4. Implement rate limiting
5. Use a proper database with backups
6. Set up CORS properly if making API calls from different domains

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Create a new Pull Request

## 📄 License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 📞 Support

For questions, issues, or feature requests, please:
- Open an issue on GitHub
- Contact the development team at support@grademaster.edu

---

**GradeMaster Dashboard** - Elevate your grading experience with premium design and powerful features. 🚀