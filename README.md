# Hospital Intranet Portal – Frontend

A modern employee intranet portal developed as part of a hospital IT training project. The portal centralizes access to daily applications and important departmental documents.

## Features

- Employee authentication
- Personalized employee dashboard
- Department-based applications and documents
- Web and desktop application categories
- Favourite applications
- Hide and restore applications
- Drag-and-drop application ordering
- Application and document search
- Persistent user preferences

## Technologies

- React
- JavaScript
- Vite
- Bootstrap
- Bootstrap Icons
- Dnd Kit
- JWT Authentication

## Installation

Clone the repository:

```bash
git clone https://github.com/hessa7a/hospital-intranet-frontend.git
cd hospital-intranet-frontend
npm install
```

Create a `.env` file in the project root:

```env
VITE_BACK_END_SERVER_URL=http://localhost:8000/api
```

Start the development server:

```bash
npm run dev
```

Access the portal at:

http://localhost:5173

## Backend Repository

https://github.com/hessa7a/hospital-intranet

## Upcoming Features

- Chatbot for application navigation and organizational information
- Improved dashboard interface
- Authorized employee account management
- Additional validation for application preferences

## Project Status

Currently under development as a locally hosted prototype.

The project uses dummy data and simulated authentication instead of the hospital's production Active Directory integration. Desktop application launching is currently simulated.

No real patient or confidential hospital data is used.