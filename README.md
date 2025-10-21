## PROFILE CARD

The Profile Card is a responsive, single-page web application built with HTML, CSS, and JavaScript. It displays a user's profile information, including an avatar, name, bio, join date, social media links, hobbies, and dislikes. The card is styled with a clean, modern design and is fully responsive for desktop (>768px), tablet (481-768px), and mobile (≤480px) devices. JavaScript adds dynamic functionality for real-time date updates and avatar image uploads.

## Features

Responsive Design: Adapts seamlessly across desktop, tablet, and mobile screens with tailored layouts.


User Profile:

* Avatar image 
  
* Name with ARIA label for accessibility.

* Bio 

* Real-time join date updated every second (in WAT timezone).


* Social media links (Twitter, LinkedIn, GitHub)

* Hobbies & Dislikes

* Avatar Upload: Client-side file upload with live preview (no backend persistence).


* Accessibility: Semantic HTML, ARIA labels, and focusable elements for screen readers and keyboard navigation.


* No External Dependencies: Uses pure HTML, CSS, and JavaScript.

## Prerequisites

* A modern web browser (e.g., Chrome, Firefox, Safari, Edge).


* No backend server required; the project is fully client-side.


## Instructions to Run Locally

## Clone or Download the Repository:
git clone <repository-url> (replace with your repo URL).
Or download and extract the ZIP file.

* Ensure Required Files:
Place nkem.jpg in the same directory as profile-card.html or update the <img> src to a valid image path.
If using a custom image, ensure it’s accessible (e.g., in the same folder or a valid URL).



## Run the Application:

Option 1: Direct Open:
Double-click profile-card.html to open in your browser.



## Customize:
Avatar: Replace nkem.jpg with your image or update the <img> src.

Content: Edit the HTML to change the name, bio, social links, hobbies, or dislikes.

Time Format: Modify the toLocaleString options in the JavaScript to adjust the date/time format or timezone.

## Test Responsiveness:

Resize the browser window or use DevTools (F12 → Toggle Device Toolbar) to emulate tablet (e.g., iPad) and mobile (e.g., iPhone) views.

Verify layout, font sizes, and spacing adjust correctly.



 ## Contact Us Page
 Custom JavaScript Form Validation (no browser defaults)

Real-time input validation for:

Full Name (required)

Email (valid email format)

Subject (required)

Message (minimum 10 characters)

Dynamic error messages and visual feedback

Accessible ARIA attributes for screen readers

Form submission simulation 

Displays success message on valid submission

Prevents accidental submission with the Enter key (except inside textareas)

Submit button disabled until all inputs are valid

## About Us Page
It is structured into multiple sections:

Bio

Goals in the Program

Areas of Low Confidence

Note to Future Self

Extra Thoughts

Uses semantic HTML5 elements for clarity and accessibility

Organized content with headers, lists, and blockquotes

Clean and responsive design

Encourages self-reflection and growth mindset presentation

Design is responsive for both on tablet, desktop, and mobile view