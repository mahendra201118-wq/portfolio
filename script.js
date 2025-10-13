// ==================== PORTFOLIO WEBSITE JAVASCRIPT ====================
// This file contains all the interactive functionality for the portfolio website

// ==================== TAB FUNCTIONALITY ====================
// Handles the tab switching in the about section
let tablinks = document.getElementsByClassName("tsb-link");
let tabcontents = document.getElementsByClassName("tab-content");

/**
 * Opens a specific tab and closes others
 * @param {string} tabname - The ID of the tab to open
 */
function opentab(tabname){
    // Close all tabs
    for(let tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(let tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    
    // Open the selected tab
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

// ==================== MOBILE MENU FUNCTIONALITY ====================
// Handles the mobile menu open/close functionality
let menubar = document.getElementById("menu");
let menuOverlay = document.getElementById("menuOverlay");
let hamburgerMenu = document.querySelector('.hamburger-menu');

/**
 * Opens the mobile menu
 */
function openmenu(){
    menubar.classList.add("active");
    menuOverlay.style.display = "block";
    document.body.style.overflow = "hidden";
}

/**
 * Closes the mobile menu
 */
function closemenu(){
    menubar.classList.remove("active");
    menuOverlay.style.display = "none";
    document.body.style.overflow = "auto";
}

// Close menu when clicking on overlay
menuOverlay.addEventListener("click", closemenu);

// Close menu when clicking on menu items
// let menuItems = document.querySelectorAll('#menu li a');
// menuItems.forEach(item => {
//     item.addEventListener('click', function(e) {
//         e.preventDefault();
//         let targetSection = this.getAttribute('data-section');
//         closemenu();
        
//         // Smooth scroll to section after menu closes
//         setTimeout(() => {
//             document.getElementById(targetSection).scrollIntoView({
//                 behavior: 'smooth'
//             });
//         }, 300);
//     });
// });
// -------------for hamburger menu-------------

function openmenu(){
    menubar.style.right='0';
}
function closemenu(){
    menubar.style.right='-320px';
    
}

// ==================== ANIMATED TEXT FUNCTIONALITY ====================
// Creates the typing animation effect in the hero section
const texts = ["Frontend Developer", "UI/UX Designer", "Web Developer", "Problem Solver"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

/**
 * Creates typing animation effect for the hero section
 */
function type() {
    if(count === texts.length){
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    
    document.querySelector(".animated-text").textContent = letter;
    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type, 2000);
    } else {
        setTimeout(type, 100);
    }
}

// ==================== FORM SUBMISSION FUNCTIONALITY ====================
// Handles contact form submission and data storage

/**
 * Handles form submission and stores data in localStorage
 * @param {Event} e - The form submission event
 */
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Validate form data
    if(!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Create data object
    const formData = {
        Name: name,
        Email: email,
        Message: message,
        Timestamp: new Date().toLocaleString()
    };
    
    // Save to localStorage (simulating database)
    let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push(formData);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    // Show success message
    document.getElementById('formSuccess').style.display = 'block';
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Hide success message after 5 seconds
    setTimeout(function() {
        document.getElementById('formSuccess').style.display = 'none';
    }, 5000);
    
    // Download as Excel (optional feature)
    downloadExcel(submissions);
});

/**
 * Downloads form submissions as Excel file
 * @param {Array} data - Array of form submission objects
 */
function downloadExcel(data) {
    try {
        // Create worksheet
        const ws = XLSX.utils.json_to_sheet(data);
        
        // Create workbook
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Contact Submissions");
        
        // Generate Excel file and trigger download
        XLSX.writeFile(wb, "contact_submissions.xlsx");
    } catch (error) {
        console.error('Error downloading Excel file:', error);
        alert('Error downloading Excel file. Please try again.');
    }
}

// ==================== INITIALIZATION ====================
// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", function() {
    // Start the typing effect after 1 second
    setTimeout(type, 1000);
    
    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize any other functionality here
    console.log('Portfolio website initialized successfully');
});

// ==================== ADDITIONAL ENHANCEMENTS ====================
// Add scroll to top functionality
window.addEventListener('scroll', function() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    
    // You can add scroll-based animations here
    if (scrollTop > 500) {
        // Add back to top button or other scroll effects
    }
});

// Add loading animation
window.addEventListener('load', function() {
    // Remove loading spinner if you add one
    document.body.classList.add('loaded');
});