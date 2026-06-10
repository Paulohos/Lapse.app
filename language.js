/* Lapse — Legal Pages: language detection and switching.
   Loaded synchronously in <head> so the correct language class is set
   before the page renders (no flash of the wrong language). */

(function () {
  "use strict";

  var STORAGE_KEY = "lapse-language";
  var SUPPORTED_LANGUAGES = ["pt", "en"];

  function getSavedLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGUAGES.indexOf(saved) !== -1 ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function getBrowserLanguage() {
    var language =
      (navigator.languages && navigator.languages[0]) ||
      navigator.language ||
      "";
    return language.toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }

  function detectLanguage() {
    return getSavedLanguage() || getBrowserLanguage();
  }

  function applyLanguageClass(language) {
    var html = document.documentElement;
    html.classList.remove("lang-pt", "lang-en");
    html.classList.add("lang-" + language);
    html.setAttribute("lang", language === "pt" ? "pt-BR" : "en");
  }

  function updateMetadata(language) {
    var titleElement = document.querySelector("title");
    if (titleElement) {
      var title = titleElement.getAttribute("data-title-" + language);
      if (title) {
        document.title = title;
      }
    }

    var description = document.querySelector('meta[name="description"]');
    if (description) {
      var content = description.getAttribute("data-description-" + language);
      if (content) {
        description.setAttribute("content", content);
      }
    }
  }

  function updateButtons(language) {
    var buttons = document.querySelectorAll("[data-language-button]");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var isActive = button.getAttribute("data-language-button") === language;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function setLanguage(language) {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // localStorage may be unavailable; the language still applies to this page.
    }
    applyLanguageClass(language);
    updateMetadata(language);
    updateButtons(language);
  }

  var initialLanguage = detectLanguage();
  applyLanguageClass(initialLanguage);

  document.addEventListener("DOMContentLoaded", function () {
    updateMetadata(initialLanguage);
    updateButtons(initialLanguage);

    var buttons = document.querySelectorAll("[data-language-button]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        setLanguage(event.currentTarget.getAttribute("data-language-button"));
      });
    }
  });
})();
