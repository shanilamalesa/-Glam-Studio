# AI Audit Log

This file documents how AI assistance was used in building this project,
in accordance with Mctaba Labs academic honesty guidelines.

---

## Project: Glam Studio USSD Customer Support

**Student:** Shanila Malesa  
**Week:** 13 — Project 2B  
**Date:** June 2026

---

## How AI Was Used

### 1. Conceptual Understanding
- Used AI to explain USSD flow before writing any code
- Asked for analogies to understand Redis session management
- Asked for explanation of JWT before implementing auth

### 2. Code Assistance
- AI helped structure the state machine dispatcher
- AI helped debug Redis connection issues (Upstash vs local)
- AI helped fix bilingual string rendering in booking flow
- AI helped debug `createLead is not a function` error

### 3. What I Built Myself
- Chose the business (Glam Studio hair salon)
- Designed the 5 menu options based on real customer questions
- Made decisions on menu flow and user experience
- Tested every flow in the AT simulator
- Debugged session persistence issues
- Set up PostgreSQL database and seed data

---

## Key Decisions I Made

- Chose local Redis over Upstash after debugging connection issues
- Decided to show prices and stylists as END screens (no extra step)
- Combined language toggle into first screen instead of main menu option
- Used one CSS file for entire dashboard instead of separate files

---

## What I Learned

- How USSD state machines work with Redis session memory
- How JWT authentication works (wristband analogy)
- How to extend an existing Express server with new routes
- How bilingual i18n works with a `t(lang, key)` function
- How React dashboard connects to an Express API