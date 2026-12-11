/* =====================================================
   CROPWISE BILINGUAL LANGUAGE ENGINE
   Languages: English and Kannada
   Saves language preference across pages.
===================================================== */

(function () {
    "use strict";

    const translations = {
        en: {
            "Home": "Home",
            "Dashboard": "Dashboard",
            "Admin": "Admin",
            "Features": "Features",
            "About": "About",
            "Contact": "Contact",
            "Smart Agriculture": "Smart Agriculture",
            "Crop Recommendation": "Crop Recommendation",
            "Live Weather": "Live Weather",
            "Soil Analysis": "Soil Analysis",
            "Crop Comparison": "Crop Comparison",
            "Seasonal Calendar": "Seasonal Calendar",
            "Water Analysis": "Water Analysis",
            "Fertilizer Guide": "Fertilizer Guide",
            "Crop History": "Crop History",
            "Reports": "Reports",
            "Get Started": "Get Started",
            "Learn More": "Learn More",
            "Explore Features": "Explore Features",
            "Select Language": "Select Language",
            "English": "English",
            "Kannada": "Kannada",
            "Welcome": "Welcome",
            "Save": "Save",
            "Cancel": "Cancel",
            "Search": "Search",
            "Submit": "Submit",
            "Download": "Download",
            "Print": "Print",
            "Generate Report": "Generate Report",
            "Select Crop": "Select Crop",
            "Select Soil Type": "Select Soil Type",
            "Select Season": "Select Season",
            "Location": "Location",
            "State": "State",
            "District": "District",
            "Farm Area": "Farm Area",
            "Rainfall": "Rainfall",
            "Water Availability": "Water Availability",
            "Temperature": "Temperature",
            "Humidity": "Humidity",
            "Wind Speed": "Wind Speed",
            "Current Weather": "Current Weather",
            "Forecast": "Forecast",
            "Recommendations": "Recommendations",
            "Results": "Results",
            "History": "History",
            "Compare Crops": "Compare Crops",
            "Planting Calendar": "Planting Calendar",
            "Irrigation": "Irrigation",
            "Nutrients": "Nutrients",
            "Soil Health": "Soil Health",
            "Add Crop": "Add Crop",
            "Edit": "Edit",
            "Delete": "Delete",
            "Clear All": "Clear All",
            "No records found": "No records found",
            "Loading": "Loading",
            "Error": "Error",
            "Try Again": "Try Again",
            "Back to Home": "Back to Home",
            "Empowering Farmers with Data-Driven Decisions":
                "Empowering Farmers with Data-Driven Decisions"
        },

        kn: {
            "Home": "ಮುಖಪುಟ",
            "Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            "Admin": "ನಿರ್ವಾಹಕ",
            "Features": "ವೈಶಿಷ್ಟ್ಯಗಳು",
            "About": "ನಮ್ಮ ಬಗ್ಗೆ",
            "Contact": "ಸಂಪರ್ಕಿಸಿ",
            "Smart Agriculture": "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",
            "Crop Recommendation": "ಬೆಳೆ ಶಿಫಾರಸು",
            "Live Weather": "ನೇರ ಹವಾಮಾನ",
            "Soil Analysis": "ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ",
            "Crop Comparison": "ಬೆಳೆ ಹೋಲಿಕೆ",
            "Seasonal Calendar": "ಋತುಮಾನ ಕ್ಯಾಲೆಂಡರ್",
            "Water Analysis": "ನೀರಿನ ವಿಶ್ಲೇಷಣೆ",
            "Fertilizer Guide": "ರಸಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ",
            "Crop History": "ಬೆಳೆ ಇತಿಹಾಸ",
            "Reports": "ವರದಿಗಳು",
            "Get Started": "ಪ್ರಾರಂಭಿಸಿ",
            "Learn More": "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
            "Explore Features": "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            "Select Language": "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            "English": "ಇಂಗ್ಲಿಷ್",
            "Kannada": "ಕನ್ನಡ",
            "Welcome": "ಸ್ವಾಗತ",
            "Save": "ಉಳಿಸಿ",
            "Cancel": "ರದ್ದುಮಾಡಿ",
            "Search": "ಹುಡುಕಿ",
            "Submit": "ಸಲ್ಲಿಸಿ",
            "Download": "ಡೌನ್‌ಲೋಡ್",
            "Print": "ಮುದ್ರಿಸಿ",
            "Generate Report": "ವರದಿ ರಚಿಸಿ",
            "Select Crop": "ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            "Select Soil Type": "ಮಣ್ಣಿನ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
            "Select Season": "ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            "Location": "ಸ್ಥಳ",
            "State": "ರಾಜ್ಯ",
            "District": "ಜಿಲ್ಲೆ",
            "Farm Area": "ಕೃಷಿ ಭೂಮಿಯ ವಿಸ್ತೀರ್ಣ",
            "Rainfall": "ಮಳೆ ಪ್ರಮಾಣ",
            "Water Availability": "ನೀರಿನ ಲಭ್ಯತೆ",
            "Temperature": "ತಾಪಮಾನ",
            "Humidity": "ಆರ್ದ್ರತೆ",
            "Wind Speed": "ಗಾಳಿಯ ವೇಗ",
            "Current Weather": "ಪ್ರಸ್ತುತ ಹವಾಮಾನ",
            "Forecast": "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
            "Recommendations": "ಶಿಫಾರಸುಗಳು",
            "Results": "ಫಲಿತಾಂಶಗಳು",
            "History": "ಇತಿಹಾಸ",
            "Compare Crops": "ಬೆಳೆಗಳನ್ನು ಹೋಲಿಸಿ",
            "Planting Calendar": "ಬಿತ್ತನೆ ಕ್ಯಾಲೆಂಡರ್",
            "Irrigation": "ನೀರಾವರಿ",
            "Nutrients": "ಪೋಷಕಾಂಶಗಳು",
            "Soil Health": "ಮಣ್ಣಿನ ಆರೋಗ್ಯ",
            "Add Crop": "ಬೆಳೆ ಸೇರಿಸಿ",
            "Edit": "ತಿದ್ದುಪಡಿ",
            "Delete": "ಅಳಿಸಿ",
            "Clear All": "ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ",
            "No records found": "ಯಾವುದೇ ದಾಖಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
            "Loading": "ಲೋಡ್ ಆಗುತ್ತಿದೆ",
            "Error": "ದೋಷ",
            "Try Again": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
            "Back to Home": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
            "Empowering Farmers with Data-Driven Decisions":
                "ಮಾಹಿತಿ ಆಧಾರಿತ ನಿರ್ಧಾರಗಳ ಮೂಲಕ ರೈತರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು"
        }
    };

    const languageNames = {
        en: "English",
        kn: "ಕನ್ನಡ"
    };

    function getLanguage() {
        const saved = localStorage.getItem("cropwise-language");
        return translations[saved] ? saved : "en";
    }

    function translateText(text, language) {
        const dictionary = translations[language] || translations.en;
        const cleanText = text.trim();

        if (dictionary[cleanText]) {
            return text.replace(cleanText, dictionary[cleanText]);
        }

        return text;
    }

    function translatePage(language) {
        const selectedLanguage =
            translations[language] ? language : "en";

        const dictionary = translations[selectedLanguage];

        document.documentElement.lang = selectedLanguage;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");

            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");

            if (dictionary[key]) {
                element.placeholder = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            const key = element.getAttribute("data-i18n-title");

            if (dictionary[key]) {
                element.title = dictionary[key];
            }
        });

        document.querySelectorAll("[data-cropwise-translate]").forEach(element => {
            if (!element.dataset.originalText) {
                element.dataset.originalText = element.textContent;
            }

            element.textContent = translateText(
                element.dataset.originalText,
                selectedLanguage
            );
        });

        const selector = document.getElementById("cropwiseLanguage");

        if (selector) {
            selector.value = selectedLanguage;
        }

        document.querySelectorAll(".cropwise-language-label").forEach(label => {
            label.textContent = languageNames[selectedLanguage];
        });

        localStorage.setItem("cropwise-language", selectedLanguage);

        document.dispatchEvent(
            new CustomEvent("cropwiseLanguageChanged", {
                detail: { language: selectedLanguage }
            })
        );
    }

    function createLanguageSelector() {
        if (document.getElementById("cropwiseLanguage")) return;

        const selector = document.createElement("select");

        selector.id = "cropwiseLanguage";
        selector.setAttribute("aria-label", "Select website language");

        selector.innerHTML = `
            <option value="en">🇬🇧 English</option>
            <option value="kn">ಕನ್ನಡ</option>
        `;

        selector.style.cssText = `
            padding:9px 12px;
            border:1px solid #d1d5db;
            border-radius:9px;
            background:white;
            color:#174c32;
            font-weight:600;
            font-size:14px;
            cursor:pointer;
            outline:none;
            max-width:140px;
        `;

        selector.addEventListener("change", function () {
            translatePage(this.value);
        });

        const header = document.querySelector("header");

        if (header) {
            const nav = header.querySelector("nav");

            if (nav) {
                nav.appendChild(selector);
            } else {
                header.appendChild(selector);
            }
        } else {
            selector.style.position = "fixed";
            selector.style.top = "15px";
            selector.style.right = "15px";
            selector.style.zIndex = "99999";

            document.body.appendChild(selector);
        }
    }

    function initialize() {
        createLanguageSelector();
        translatePage(getLanguage());
    }

    window.CROPWISE_LANGUAGE = {
        translate: translatePage,
        getLanguage: getLanguage,
        translations: translations
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();
