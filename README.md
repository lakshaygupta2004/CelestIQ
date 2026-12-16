CelestIQ - Intelligence beyond the Horizon is a React-based project designed to replicate the functionality of the Google Gemini AI chatbot, leveraging the Google Gemini API for enhanced conversational interactions.

The application aims to provide a seamless and engaging conversational experience by integrating the Google Gemini API into its core functionalities. It allows users to engage in meaningful discussions on various topics while benefiting from the cutting-edge technology behind Google Gemini.


<img src="./src/assets/CelestIQ_4K.png" alt="CelestIQ Logo" width="60%" height="auto"/>

Vercel: https://celest-iq.vercel.app/

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
    - [Core Features](#core-features)
    - [Additional Features](#additional-features)
    - [Potential Enhancements](#potential-enhancements)
- [Installation](#installation)
- [Usage](#usage)
- [Acknowledgment](#acknowledgment)

## Introduction
CelestIQ - Intelligence beyond the Horizon is a web application built using React that emulates the Google Gemini AI chatbot. The application offers a user-friendly interface to interact with the Gemini model, enabling users to ask questions and receive informative, conversational responses.

## Features

### Core Features

- **Interactive Chat Interface:** A sleek and responsive chat interface to facilitate seamless interaction with the Gemini model.
- **Simulated Typing Effect:** Mimics natural typing to enhance the conversational experience.
- **Google Gemini API Integration:** Leverages the Google Gemini API to generate accurate and informative responses.

### Additional Features

- **React Framework:** Utilizes the power of React's component-based architecture for efficient and maintainable code.
- **CSS Styling:** Custom CSS for an aesthetically pleasing and user-friendly interface design.

### Potential Enhancements

- **Conversation History:** Logs previous interactions for easy reference and continuity in conversations.
- **Rich UI Elements:** Adds advanced UI elements such as emojis, text formatting options, and user avatars to enrich the chat experience.
- **Extended Functionality:** Plans to incorporate features like image search, language translation, and more to enhance the chatbot’s capabilities.

## Local development

1. Run `npm ci`.
2. Create `.env.local` using `.env.example`. Set a valid server-side `GEMINI_API_KEY` and an enabled `GEMINI_MODEL`. Do not prefix the key with `VITE_` or put it in browser code.
3. Run `npx vercel dev` to serve both Vite and the serverless API. Use `npm run dev` for UI-only development.
4. Run `node --test tests/*.test.js` and `npm run build`.

## Deployment

Configure `GEMINI_API_KEY` and `GEMINI_MODEL` in the Vercel project's server environment. Rotate any key previously used in a client-side build. The API validates prompts and applies best-effort per-instance throttling; configure a distributed or edge rate limit and appropriate access control before enabling the public production endpoint.

## Acknowledgment

Special thanks to **[GreatStack](https://www.youtube.com/@GreatStackDev)** for his [Gemini Clone tutorial](https://youtu.be/0yboGn8errU?feature=shared) that served as a valuable reference for this project.

It's also essential to acknowledge **Google** for providing their free Gemini APIs and **vercel** for providing their free-of-cost hosting plans, which greatly contributed to the success of this project. Their support has been invaluable.


