document.addEventListener("DOMContentLoaded", () => {

    // AUTOMATIC FOOTER YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // RESPONSIVE HAMBURGER MENU
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (toggle && nav) {

        toggle.addEventListener("click", () => {

            const open = nav.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(open));

            toggle.setAttribute(
                "aria-label",
                open ? "Close navigation" : "Open navigation"
            );

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("open");

                toggle.setAttribute("aria-expanded", "false");

            });

        });
    }


    // INVESTMENT PROGRESS CHAT
    const launcher = document.querySelector(".chat-launcher");
    const panel = document.querySelector(".chat-panel");
    const close = document.querySelector(".chat-close");

    const messages = document.querySelector(".chat-messages");
    const input = document.querySelector(".chat-input");
    const send = document.querySelector(".chat-send");


    // SAMPLE INVESTMENT RESPONSES
    const replies = {

        summary:
        "Demo portfolio summary: Sample amount invested: $1,000.00. Sample portfolio value: $1,045.00. These figures are fictional examples used to demonstrate the interface; they are not actual account data or a forecast.",

        progress:
        "Sample progress: 45% of the illustrative 60-day display period has elapsed. Demo status: In progress. This percentage represents a timeline only, not investment performance or profit.",

        risk:
        "Investment risk: You can lose some or all of your invested capital. Returns are not guaranteed. Review the legal provider, fees, custody arrangements, withdrawal terms and regulatory permissions before investing."

    };


    // DISPLAY CHAT MESSAGES
    function addMessage(text, who = "bot") {

        if (!messages) return;

        const node = document.createElement("div");

        node.className = `message ${who}`;

        node.textContent = text;

        messages.appendChild(node);

        messages.scrollTop = messages.scrollHeight;

    }


    // OPEN AND CLOSE CHAT
    if (launcher && panel) {

        launcher.addEventListener("click", () => {

            panel.hidden = !panel.hidden;

            if (!panel.hidden && input) {
                input.focus();
            }

        });

        if (close) {

            close.addEventListener("click", () => {

                panel.hidden = true;

            });

        }


        // CHAT QUICK-REPLY BUTTONS
        document.querySelectorAll("[data-chat]").forEach(button => {

            button.addEventListener("click", () => {

                addMessage(button.textContent, "user");

                addMessage(
                    replies[button.dataset.chat] ||
                    "I can show the demo portfolio summary, progress update or risk information."
                );

            });

        });


        // SEND USER QUESTIONS
        function sendQuestion() {

            if (!input || !input.value.trim()) return;

            const question = input.value.trim();

            addMessage(question, "user");

            input.value = "";

            const q = question.toLowerCase();

            let answer =
                "This demo assistant is not connected to a real account. Try asking for a portfolio summary, progress update or risk information.";


            if (
                q.includes("progress") ||
                q.includes("status") ||
                q.includes("how far")
            ) {

                answer = replies.progress;

            } else if (
                q.includes("amount") ||
                q.includes("balance") ||
                q.includes("summary") ||
                q.includes("invested")
            ) {

                answer = replies.summary;

            } else if (
                q.includes("risk") ||
                q.includes("safe") ||
                q.includes("guarantee") ||
                q.includes("loss")
            ) {

                answer = replies.risk;

            }

            addMessage(answer);

        }


        // SEND BUTTON
        if (send) {

            send.addEventListener("click", sendQuestion);

        }


        // SEND USING ENTER KEY
        if (input) {

            input.addEventListener("keydown", event => {

                if (event.key === "Enter") {

                    sendQuestion();

                }

            });

        }

    }


    // CONTACT FORM DEMONSTRATION
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const note = contactForm.querySelector(".form-note");

            if (note) {

                note.textContent =
                    "Thank you. This is a front-end demo; connect a secure backend to receive and process messages.";

            }

            contactForm.reset();

        });

    }

});