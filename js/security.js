"use strict";

(() => {
    const translations = window.TacoTranslations || {};

    Object.assign(translations, {
        "Privacy": "Súkromie",
        "Your privacy matters.": "Na tvojom súkromí záleží.",
        "Privacy Center": "Centrum súkromia",
        "Privacy by design": "Súkromie od základov",
        "TacoTechLab Software Center is designed to operate without tracking or analytics.": "TacoTechLab Software Center je navrhnutý bez sledovania a analytiky.",
        "No tracking": "Bez sledovania",
        "No advertising trackers are intentionally included.": "Web zámerne neobsahuje reklamné sledovacie nástroje.",
        "Local preferences": "Lokálne nastavenia",
        "Appearance and language preferences are stored locally in your browser.": "Nastavenia vzhľadu a jazyka sa ukladajú lokálne v prehliadači.",
        "No account required": "Bez registrácie",
        "You do not need an account to browse the software catalog.": "Na prehliadanie katalógu nepotrebuješ účet.",
        "External communication": "Externá komunikácia",
        "Email communication is handled by your email provider.": "E-mailovú komunikáciu spracúva tvoj poskytovateľ e-mailu.",
        "Hosting privacy": "Súkromie hostingu",
        "A future hosting provider may process standard connection logs.": "Budúci poskytovateľ hostingu môže spracúvať bežné záznamy pripojení.",
        "Private software": "Súkromný softvér",
        "Private application installers are not publicly distributed through this website.": "Inštalátory súkromných aplikácií sa prostredníctvom tohto webu verejne nešíria.",
        "Manage local data": "Správa lokálnych údajov",
        "Remove your saved TacoTechLab website preferences.": "Odstráň uložené nastavenia webu TacoTechLab.",
        "Clear local preferences": "Vymazať lokálne nastavenia",
        "Privacy contact": "Kontakt pre ochranu súkromia",
        "Contact TacoTechLab with privacy-related questions.": "Kontaktuj TacoTechLab s otázkami týkajúcimi sa súkromia.",
        "Preferences cleared.": "Nastavenia boli vymazané.",
        "Unable to clear preferences.": "Nastavenia sa nepodarilo vymazať."
    });

    const reset = document.getElementById("privacy-reset");
    const feedback = document.getElementById("privacy-feedback");

    if (reset) {
        reset.addEventListener("click", () => {
            const slovak = document.documentElement.lang === "sk";

            const message = slovak
                ? "Naozaj chceš obnoviť nastavenia webu?"
                : "Reset your website preferences?";

            if (!window.confirm(message)) return;

            try {
                localStorage.removeItem("tacotechlab-settings");
                localStorage.removeItem("tacotechlab-language");

                window.location.reload();
            } catch {
                feedback.textContent =
                    "Unable to clear preferences.";
            }
        });
    }

    document.querySelectorAll("img").forEach(image => {
        image.decoding = "async";
    });

    console.info("Taco Privacy Center initialized.");
})();
