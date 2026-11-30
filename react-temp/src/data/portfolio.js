export const portfolio = {
  name: 'Akash Hugar',
  title: 'Developer Portfolio',
  image: 'my-avatar.png',
  resume: 'Akash_Resume.pdf',

  contact: {
    email: 'hugarakash22@gmail.com',
    phone: '+918105949139',
    phoneDisplay: '+91 8105949139',
    linkedin: 'https://www.linkedin.com/in/akashsp2003/',
    github: 'https://github.com/AKASH-22203',
    website: 'https://akash-22203.github.io/profile/',
    location: 'Bangalore, India',
  },

  navigation: ['About', 'Resume', 'Skills', 'Projects', 'Contact'],

  expertise: [
    { title: 'Web Development', icon: 'code' },
    { title: 'Software Development', icon: 'monitor' },
    { title: 'DevOps', icon: 'server' },
  ],

  projects: [
    // 1. Portfolio
    {
      title: 'Portfolio',
      image: 'proj1profile.png',
      category: 'Web Development',

      description:
        'A professional, responsive developer portfolio showcasing my technical skills, professional experience, and project history. Features a modern interface, smooth transitions, and dedicated sections for exploring my work.',

      features: [
        {
          title: 'Personal Branding',
          description:
            'A professional, responsive portfolio showcasing development skills and project history.',
        },
        {
          title: 'Dynamic UI',
          description:
            'Integrated smooth transitions, interactive navigation, and a modern dark-themed aesthetic.',
        },
      ],

      technologies: ['HTML', 'CSS', 'JavaScript'],

      github: 'https://github.com/AKASH-22203/profile',
      liveDemo: 'https://akash-22203.github.io/profile/',
    },

    // 2. Java Quiz Application
    {
      title: 'Java Quiz Application',
      image: 'proj2java.png',
      category: 'Software Development',

      description:
        'A multi-tiered desktop quiz application built using Java Swing, featuring a custom graphical interface, user authentication, quiz rule validation, dynamic question progression, real-time scoring, and interactive timer functionality.',

      features: [
        {
          title: 'Desktop Application Architecture',
          description:
            'Developed a multi-tiered desktop application using Java Swing, featuring a custom-built GUI with distinct modules for user authentication, rule validation, and dynamic quiz progression.',
        },
        {
          title: 'Real-Time Scoring System',
          description:
            'Engineered a real-time scoring engine and interactive timer functionality, utilizing event-driven programming to manage state transitions and provide instant user feedback.',
        },
      ],

      technologies: ['Java', 'Swing', 'AWT'],

      github: 'https://github.com/AKASH-22203/javaquizapplication',
    },

    // 3. OCR Document Processing
    {
      title: 'OCR-Based Document Processing Web App',
      image: 'ocr-project.png',
      category: 'Web Development',

      description:
        'A web-based OCR system that extracts text from uploaded images and converts it into structured JSON format for easy data processing. Integrates the OCR.space API for cloud-based text extraction and provides an interactive interface for processing documents.',

      features: [
        {
          title: 'Text Extraction',
          description:
            'Developed a web-based OCR system to extract text from images and convert it into structured JSON format for easy data processing.',
        },
        {
          title: 'OCR API Integration',
          description:
            'Integrated OCR functionality using the OCR.space API to enable cloud-based text extraction without dependency on local installations.',
        },
        {
          title: 'Interactive Web Interface',
          description:
            'Built an interactive user interface to upload images, display extracted JSON data, and provide download functionality.',
        },
        {
          title: 'Deployment',
          description:
            'Deployed the application on Render, enabling real-time document processing and online accessibility.',
        },
      ],

      technologies: ['Python', 'Flask', 'OCR API', 'JSON', 'REST API'],

      github: 'https://github.com/AKASH-22203/ocr-app',
      liveDemo: 'https://ocr-app-f80q.onrender.com/',
    },

    // 4. Music Player
    {
      title: 'Music Player',
      image: 'proj3music.png',
      category: 'Application',

      description:
        'A dynamic web-based music player featuring a custom user interface and interactive playback controls. Uses JavaScript arrays to manage tracklists, audio assets, and metadata for seamless music playback.',

      features: [
        {
          title: 'Music Playback',
          description:
            'Developed a dynamic web-based music player featuring a custom user interface and core playback controls, including play, pause, stop, and track navigation.',
        },
        {
          title: 'Dynamic Track Management',
          description:
            'Engineered a scalable data structure using JavaScript arrays to manage tracklists, allowing for seamless integration and rendering of new audio assets and metadata.',
        },
      ],

      technologies: ['HTML', 'CSS', 'JavaScript'],

      github: 'https://github.com/AKASH-22203/musicPlayer',
      liveDemo: 'https://akash-22203.github.io/musicPlayer/',
    },

    // 5. Placement Predictor
    {
      title: 'Placement Predictor',
      image: 'placementpredictor.png',
      category: 'Machine Learning',

      description:
        'A Machine Learning-based application that predicts a student’s placement probability using academic performance, technical skills, and profile-based attributes. Uses a Random Forest classification model and provides personalized recommendations to improve placement readiness.',

      features: [
        {
          title: 'Placement Prediction',
          description:
            'Developed a Machine Learning-based application that predicts a student’s placement probability using academic performance, technical skills, and profile-based attributes.',
        },
        {
          title: 'Machine Learning Model',
          description:
            'Implemented a Random Forest Classification model with data preprocessing and a model training pipeline to generate placement predictions.',
        },
        {
          title: 'Interactive Web Application',
          description:
            'Built a user-friendly Streamlit interface allowing users to enter details such as CGPA, aptitude score, communication skills, internships, attendance, projects, and backlogs.',
        },
        {
          title: 'Recommendation System',
          description:
            'Generated personalized improvement suggestions based on prediction results to help students improve their placement readiness.',
        },
        {
          title: 'Model Deployment',
          description:
            'Integrated the trained ML model using model.pkl for real-time prediction and application deployment.',
        },
      ],

      technologies: [
        'Python',
        'Machine Learning',
        'Streamlit',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Random Forest',
      ],

      github: 'https://github.com/AKASH-22203/Placement_Predictor',
    },

    // 6. QR Code Generator & Scanner
    {
      title: 'QR Code Generator & Scanner',
      image: 'proj4qrcode.png',
      category: 'Application',

      description:
        'A QR code generation and scanning application featuring URL validation, QR image downloads, clipboard copying, webcam-based scanning, and a separate command-line interface. Uses OpenCV for QR code detection and validation.',

      features: [
        {
          title: 'QR Code Generation',
          description:
            'Developed a QR code generator that creates QR codes exclusively for valid and resolvable website URLs with automatic HTTPS normalization and domain validation.',
        },
        {
          title: 'URL Validation',
          description:
            'Implemented URL format validation and DNS verification to prevent QR codes from being generated for invalid, malformed, or nonexistent websites.',
        },
        {
          title: 'QR Code Scanner',
          description:
            'Built a webcam-based QR scanner using OpenCV to detect and decode QR codes and validate the scanned content before opening website URLs.',
        },
        {
          title: 'Web Application',
          description:
            'Developed a responsive Flask-based web interface with QR generation, QR image download, clipboard copy, webcam scanning, and URL validation.',
        },
        {
          title: 'CLI Application',
          description:
            'Developed a separate command-line interface supporting terminal QR previews, QR downloads, clipboard copying, URL validation, and continuous QR generation.',
        },
        {
          title: 'Deployment',
          description:
            'Deployed the Flask web application on Render, making the QR generator and scanner publicly accessible online.',
        },
      ],

      technologies: [
        'Python',
        'Flask',
        'OpenCV',
        'PyQRCode',
        'HTML',
        'CSS',
        'JavaScript',
      ],

      github: 'https://github.com/AKASH-22203/qrcodegenerator',
      liveDemo: 'https://qrcodegenerator-iyzh.onrender.com/',
    },

    // 7. MedPrep 2027
    {
      title: 'MedPrep 2027',
      image: 'MedPrep.png',
      category: 'Web Development',

      description:
        'A full-stack medical entrance preparation resource portal featuring 19 subject-wise previous-year question collections, searchable study notes, and PDF viewing and downloading. Integrates Google Drive API through a backend that securely accesses and streams private learning resources.',

      features: [
        {
          title: 'Study Resource Portal',
          description:
            'Developed a full-stack medical entrance preparation resource portal for organizing and accessing learning materials.',
        },
        {
          title: 'Previous Year Questions',
          description:
            'Organized Previous Year Questions into 19 subject-wise collections for structured exam preparation.',
        },
        {
          title: 'Searchable Study Notes',
          description:
            'Added searchable study notes to make learning resources easier to discover.',
        },
        {
          title: 'PDF Management',
          description:
            'Implemented PDF viewing and downloading functionality for study resources.',
        },
        {
          title: 'Google Drive Integration',
          description:
            'Integrated Google Drive API to access private resource folders through the backend.',
        },
        {
          title: 'Secure Backend Processing',
          description:
            'Backend streams PDF resources without exposing private Google Drive credentials.',
        },
        {
          title: 'Deployment',
          description:
            'Frontend deployed on Vercel and backend deployed on Render.',
        },
      ],

      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'Google Drive API',
      ],

      github: 'https://github.com/AKASH-22203/MedPrep2027',
      liveDemo: 'https://med-prep2027.vercel.app',
    },

    // 8. Sign Language Detection
    {
      title: 'Sign Language Detection',
      image: 'proj5signlang.png',
      category: 'Machine Learning',

      description:
        'A computer vision application for real-time sign language recognition and translation. Supports live camera detection, image uploads, and video processing to identify signs and translate them into understandable output.',

      features: [
        {
          title: 'Live Detection',
          description:
            'Activates the user’s camera to capture live video feed and detect signs in real time, providing immediate feedback and translation.',
        },
        {
          title: 'Image Upload',
          description:
            'Users can upload an image containing a hand sign, and the system analyzes and identifies the sign depicted.',
        },
        {
          title: 'Video Upload',
          description:
            'Allows users to upload a video file, which the system processes to detect and translate signs present in the video frames.',
        },
      ],

      technologies: [
        'Python',
        'Flask',
        'Keras',
        'HTML',
        'CSS',
        'JavaScript',
        'Computer Vision',
      ],

      github: 'https://github.com/AKASH-22203/sign_language_detection_main',
    },
  ],
}
