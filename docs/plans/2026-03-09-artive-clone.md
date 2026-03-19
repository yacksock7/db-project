# ARTIVE Clone - Creative Agency Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a creative agency website clone of artive.co.kr with company intro and customer consultation form.

**Architecture:** Spring Boot 3.5.0 backend with JPA + PostgreSQL, React + TypeScript + Vite frontend with Tailwind CSS. Single-page style homepage with smooth scroll sections, separate consultation form page.

**Tech Stack:** Java 17, Spring Boot 3.5.0, Spring Data JPA, PostgreSQL, React 19, TypeScript, Vite, Tailwind CSS, Lucide React icons

---

### Task 1: Backend - Gradle Project Setup

**Files:**
- Create: `build.gradle`
- Create: `settings.gradle`
- Create: `src/main/resources/application.yml`
- Create: `src/main/java/com/artive/web/ArtiveApplication.java`

**Step 1: Create build.gradle**
Same structure as wedding project: Spring Boot 3.5.0, JPA, Web, Validation, PostgreSQL, Lombok.

**Step 2: Create application.yml**
DB: `jdbc:postgresql://localhost:5432/artive`, username: `youngrackchoi`, ddl-auto: update, port: 8080.

**Step 3: Create main application class**

**Step 4: Verify build**
Run: `./gradlew build`

---

### Task 2: Backend - JPA Entities

**Files:**
- Create: `src/main/java/com/artive/web/domain/Consultation.java`
- Create: `src/main/java/com/artive/web/domain/Portfolio.java`
- Create: `src/main/java/com/artive/web/domain/Service.java`

Consultation: id, name, phone, email, message, createdAt
Portfolio: id, title, description, imageUrl, category, createdAt
Service: id, title, description, icon, displayOrder

---

### Task 3: Backend - Repositories, DTOs, Services, Controllers

**Files:**
- Create: repositories for each entity
- Create: DTOs (ConsultationRequest/Response, PortfolioResponse, ServiceResponse)
- Create: service classes
- Create: REST controllers

API endpoints:
- POST/GET `/api/consultations`
- GET `/api/portfolios`
- GET `/api/services`

---

### Task 4: Backend - Data Initializer

**Files:**
- Create: `src/main/java/com/artive/web/config/DataInitializer.java`

Seed sample portfolios and services on startup.

---

### Task 5: Frontend - Project Setup

**Files:**
- Create: `frontend/package.json`, `frontend/vite.config.ts`, `frontend/tailwind.config.js`, etc.

Same setup as wedding project with Tailwind, React Router, Lucide icons.

---

### Task 6: Frontend - Layout & Navigation

**Files:**
- Create: `frontend/src/components/Header.tsx`
- Create: `frontend/src/components/Footer.tsx`
- Create: `frontend/src/components/Layout.tsx`

ARTIVE style: dark fixed header, green (#00d255) accent, Montserrat font.

---

### Task 7: Frontend - Homepage Sections

**Files:**
- Create: `frontend/src/pages/HomePage.tsx`
- Create: `frontend/src/components/HeroSection.tsx`
- Create: `frontend/src/components/AboutSection.tsx`
- Create: `frontend/src/components/ServicesSection.tsx`
- Create: `frontend/src/components/PortfolioSection.tsx`
- Create: `frontend/src/components/ContactCTA.tsx`

---

### Task 8: Frontend - Consultation Form Page

**Files:**
- Create: `frontend/src/pages/ContactPage.tsx`

Form fields: name, phone, email, message. POST to /api/consultations.

---

### Task 9: Frontend - About & Portfolio Pages

**Files:**
- Create: `frontend/src/pages/AboutPage.tsx`
- Create: `frontend/src/pages/PortfolioPage.tsx`

---

### Task 10: Integration & Polish

- Wire up React Router (App.tsx)
- API utility functions
- Responsive design verification
- Scroll animations
