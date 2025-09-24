# Jarurat_Care_Assessment

# Firstly you should Install npm before you gonna start the application, 
# because it doesn't have node modules, so it won't work without installing the NPM
# follow the points below 

## How to Run

1. Download or unzip the project.
2. Open terminal in the project folder.
3. Run:
   npm install
4. After installation, start the app with:
   npm start

#  Patient Records Dashboard

A responsive **ReactJS** application for managing patient records.  
This was created as an internship assessment project on Internshala.

## Features

- **Landing Page**
  - Simple header with "Jarurat Care"
  - Navigation: Home | Patients | About  

- **Patients Page**
  - Fetches patient data from mock JSON (`mockPatients.json` inside `public/`)
  - Search bar to filter patients by name
  - Patient details shown in responsive cards
  - "View Details" button → details shown in a modal
  - Add new patient form (local state update, no backend)
  - Loading & error states while fetching  

- **Responsive UI**
  - Works across Desktop, Tablet, and Mobile
  - Clean card/grid layout
  - Styled footer with developer info

---

## Tech Stack

-  ReactJS (Hooks + Router)
-  CSS (Flexbox, Grid, Media Queries)
-  JSON (mock data via `public/mockPatients.json`)

---

##  Project Structure
patient-dashboard/
├─ public/
│ ├─ index.html
│ ├─ mockPatients.json # mock data used for patients
├─ src/
│ ├─ components/
│ │ ├─ Navbar.jsx
│ │ ├─ Landing.jsx
│ │ ├─ PatientsPage.jsx
│ │ ├─ PatientCard.jsx
│ │ ├─ PatientModal.jsx
│ │ ├─ AddPatientForm.jsx
│ │ └─ Footer.jsx
│ ├─ App.js
│ ├─ index.js
│ └─ index.css
├─ package.json
└─ README.md


---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/gokulv2003/JARURAT_CARE_ASSESSMENT_.git
   cd JARURAT_CARE_ASSESSMENT_
2. Install dependencies:
    npm install
3. Start development server:
    npm start
4. Open browser at:
    http://localhost:3000


## About Me
👨‍💻 Gokul — Aspiring Web Developer
📧 gokulvenkateswararao03@gmail.com
🌐 [GitHub](https://github.com/gokulv2003/) | [LinkedIn](https://www.linkedin.com/in/gokul-venkateswararao/)



