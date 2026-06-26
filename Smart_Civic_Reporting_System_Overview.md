# Smart Civic Reporting System - Project Overview

## What is this project?
The **Smart Civic Reporting System** is a digital platform designed to help citizens easily report local civic issues (like garbage, potholes, water leaks, and broken streetlights) directly to the municipal authorities. 

The main goal is to make reporting simple for everyone, without needing to download or install any new mobile apps. People can report issues using the tools they already have: **WhatsApp, SMS, or even Voice Calls (IVR)**.

## Key Features

### 1. Easy Reporting for Citizens
- **WhatsApp**: Send a message, pick a language, select the issue category, upload a photo, and share your location.
- **SMS & Voice Call**: Even people with basic mobile phones can report issues by sending an SMS or following voice prompts.
- **Multi-language Support**: Citizens can interact in English, Tamil, Hindi, or Telugu.

### 2. Smart Routing Engine
- Issues are automatically assigned to the correct department (e.g., Sanitation for garbage, Electricity for streetlights).
- The system automatically finds the nearest available field worker and assigns the task to them.

### 3. Worker Dispatch & App-Free Tasks
- Field workers receive task alerts on WhatsApp (with Google Maps links) or via SMS.
- They can easily accept tasks and upload photos to prove the job is done, right from WhatsApp!

### 4. Admin & Supervisor Dashboard
- A complete web-based dashboard for supervisors to view all complaints on a map.
- They can track the status of complaints (Open, In Progress, Resolved).
- **Automated Escalations**: If a worker doesn't finish a task on time, the system automatically reminds them or reassigns the work!

### 5. Citizen Rewards System
- Citizens get updates whenever their complaint is addressed.
- Active citizens earn "Community Helper" badges to encourage more people to keep their city clean!

## Technologies Used
- **Frontend**: Next.js, Tailwind CSS (for the beautiful Admin Dashboard)
- **Backend**: Node.js & Express
- **Database**: Supabase (PostgreSQL)
- **Messaging**: Twilio (for WhatsApp, SMS, and Voice Calls)
- **Maps**: Google Maps API

## Summary
In short, this project bridges the gap between citizens and the government by using simple communication tools (WhatsApp/SMS) to manage civic complaints smartly and efficiently.
