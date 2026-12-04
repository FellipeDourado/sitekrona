
/* =====================================================
   1. EFEITO INTERATIVO DOS CARDS
===================================================== */

const cardsContainers = document.querySelectorAll(
    "#cards, #results-cards"
);

cardsContainers.forEach(container => {

    container.addEventListener("mousemove", event => {

        const cards = container.querySelectorAll(".card");

        cards.forEach(card => {

            const rect = card.getBoundingClientRect();

            card.style.setProperty(
                "--mouse-x",
                `${event.clientX - rect.left}px`
            );

            card.style.setProperty(
                "--mouse-y",
                `${event.clientY - rect.top}px`
            );

        });

    });

});


/* =====================================================
   2. MENU DROPDOWN
===================================================== */

// Abrir e fechar menus
document.querySelectorAll(".dropdown-toggle").forEach(button => {

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        const dropdown = this.closest(".dropdown");

        if (!dropdown) return;

        // Fechar os outros menus
        document.querySelectorAll(".dropdown").forEach(menu => {

            if (menu !== dropdown) {
                menu.classList.remove("active");
            }

        });

        // Alternar menu selecionado
        dropdown.classList.toggle("active");

    });

});


// Fechar menus ao clicar fora
document.addEventListener("click", event => {

    if (!event.target.closest(".dropdown")) {

        document.querySelectorAll(".dropdown").forEach(menu => {
            menu.classList.remove("active");
        });

    }

});


/* =====================================================
   3. SISTEMA DE TRADUÇÃO
===================================================== */

function changeLanguage(language) {

    // Verificar se o dicionário existe
    if (typeof translations === "undefined") {
        console.error("Arquivo de traduções não foi carregado.");
        return;
    }

    const dictionary = translations[language] || translations.pt;

    if (!dictionary) {
        console.error("Dicionário do idioma não encontrado.");
        return;
    }

    // Traduzir textos
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");
        const translation = dictionary[key];

        if (typeof translation === "string") {

            element.textContent = translation;

        } else if (translation !== undefined) {

            console.warn(
                `A tradução "${key}" não é um texto válido:`,
                translation
            );

        }

    });


    // Traduzir placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");
        const translation = dictionary[key];

        if (typeof translation === "string") {

            element.setAttribute("placeholder", translation);

        }

    });


    // Atualizar idioma do documento
    document.documentElement.lang =
        language === "pt" ? "pt-BR" : language;


    // Atualizar dropdown de idiomas
    updateLanguageDropdown(language);


    // Salvar idioma escolhido
    localStorage.setItem("grupoKronaLanguage", language);

}


/* =====================================================
   4. DROPDOWN DE IDIOMAS
===================================================== */

const languageButton = document.getElementById("languageButton");
const languageOptions = document.getElementById("languageOptions");


// Informações dos idiomas
const languageData = {

    pt: {
        name: "Português",
        abbreviation: "PT",
        flag: "https://flagcdn.com/w40/br.png",
        alt: "Brasil"
    },

    en: {
        name: "English",
        abbreviation: "EN",
        flag: "https://flagcdn.com/w40/us.png",
        alt: "United States"
    },

    es: {
        name: "Español",
        abbreviation: "ES",
        flag: "https://flagcdn.com/w40/es.png",
        alt: "España"
    }

};


// Abrir e fechar dropdown
if (languageButton && languageOptions) {

    languageButton.addEventListener("click", event => {

        event.stopPropagation();

        languageOptions.classList.toggle("show");

    });


    // Selecionar idioma
    languageOptions.querySelectorAll("[data-lang]").forEach(button => {

        button.addEventListener("click", event => {

            event.stopPropagation();

            const language = button.dataset.lang;

            changeLanguage(language);

            languageOptions.classList.remove("show");

        });

    });


    // Fechar ao clicar fora
    document.addEventListener("click", event => {

        if (!event.target.closest(".language-dropdown")) {

            languageOptions.classList.remove("show");

        }

    });

}


// Atualizar idioma selecionado no botão
function updateLanguageDropdown(language) {

    const selectedLanguage = languageData[language];

    if (!selectedLanguage || !languageButton) return;

    languageButton.innerHTML = `
        <img
            src="${selectedLanguage.flag}"
            alt="${selectedLanguage.alt}"
        >

        <span>${selectedLanguage.abbreviation}</span>

        <i class="bi bi-chevron-down"></i>
    `;


    // Destacar idioma selecionado
    if (languageOptions) {

        languageOptions.querySelectorAll("[data-lang]").forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.lang === language
            );

        });

    }

}


/* =====================================================
   5. RECUPERAR IDIOMA SALVO
===================================================== */

const savedLanguage =
    localStorage.getItem("grupoKronaLanguage") || "pt";

changeLanguage(savedLanguage);
