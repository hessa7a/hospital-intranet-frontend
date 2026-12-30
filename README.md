# Hospital Intranet Portal – Frontend

## Overview

A modern hospital intranet portal developed as part of an IT training project to improve the accessibility, organization, and usability of internal hospital resources.

The portal provides employees with a centralized workspace where they can access daily applications, important documents, and department-specific resources without having to remember individual application URLs.

## Features

- Employee authentication and authorization
- Personalized employee dashboard
- Department-based application filtering
- Department-based document filtering
- Web and desktop application categories
- Favourite applications
- Hide and restore applications
- Drag-and-drop application reordering
- Persistent user preferences
- Application and document search
- Reset dashboard preferences

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| Bootstrap | User interface styling |
| Bootstrap Icons | Interface icons |
| React Router | Navigation and protected routes |
| Dnd Kit | Drag-and-drop functionality |
| JWT | Authentication |
| REST API | Backend communication |

## Backend Integration

The frontend communicates with a Python FastAPI backend connected to a PostgreSQL database.

Backend repository:
https://github.com/hessa7a/hospital-intranet

## Project Objectives

- Modernize the existing hospital intranet.
- Improve employee productivity and accessibility.
- Centralize internal hospital resources.
- Provide department-specific content.
- Allow employees to personalize their workspace.
- Simplify navigation across hospital applications.

## Project Status

Under active development as a locally hosted prototype.

## Data and Privacy

This project uses dummy data for development and testing.
Authentication uses local employee accounts for demonstration
purposes rather than production Active Directory integration.

No real patient records or confidential hospital data are used.