# **Stellive Cover Song Recommendation App**

A web application for discovering and listening to cover songs by the virtual YouTuber group **Stellive**.

## **Project Overview**
This project provides a simple interface where users can get a random cover song recommendation from the members of Stellive. Each recommendation is presented in a custom `SongCard` component that embeds a YouTube video.

## **Project Details**
*   **Framework-less Development:** Built using standard HTML, CSS, and modern JavaScript (ES Modules).
*   **Web Components:** Uses a custom `song-card` element to encapsulate the song display and video embed.
*   **Modern CSS:** Employs CSS custom properties, flexbox, transitions, and glassmorphism for a responsive and vibrant look.
*   **Aesthetics:** High-contrast color palette (dark background with vivid accents), responsive layouts, and interactive UI elements.
*   **Continuous Deployment:** Configured to automatically and continuously push changes to the GitHub repository.

## **Features Implemented**
*   **Random Song Recommendation:** Provides a random song based on a pool of songs from Stellive members.
*   **Member Filtering:** Allows users to filter songs by specific Stellive members (Kanna, Uni, Hina, Mashiro, Lize, Tabi, Kaede, Tsumugi).
*   **Custom `SongCard` Component:** Encapsulated UI for song details and YouTube video embedding.
*   **Vibrant UI Design:** Modern aesthetic with glassmorphism effects and animated buttons.
*   **Continuous GitHub Auto-Push:** Background script `autopush.sh` automatically commits and pushes changes to GitHub every 5 minutes.

## **Technical Implementation**

### **1. Core Logic (`main.js`)**
*   Maintains a database of songs for each Stellive member.
*   Implements filtering logic based on the user's selection.
*   Dynamically creates and appends the `song-card` component to the DOM.

### **2. UI Component (`SongCard.js`)**
*   A custom element that handles its own shadow DOM for styling and structure.
*   Robustly parses YouTube URLs to generate embed links.

### **3. Styling (`style.css`)**
*   Uses a dark theme with vibrant gradients.
*   Implements responsive design for mobile and desktop.
*   Adds interactive hover and active states for buttons.

### **4. Automation (`autopush.sh` & `.idx/dev.nix`)**
*   `autopush.sh`: A shell script that runs in a loop, committing and pushing changes.
*   `.idx/dev.nix`: Configured to launch the `autopush.sh` script on workspace start.

## **Future Enhancements**
*   Integrate with the YouTube API to fetch song metadata automatically.
*   Add a "favorites" list for users to save their favorite recommendations.
*   Implement a "light mode" for accessibility.
