
// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});


// ==========================================
// FALAS DO GOTA
// ==========================================

const gotaSpeech = document.getElementById("gotaSpeech");

const gotaMessages = {
    inicio: "Oi! Eu sou o Gota! Vamos aprender juntos a cuidar da sua hidratação? 💙",

    beneficios: "A água participa de várias funções importantes do seu organismo! 🌿",

    dicas: "Tenho algumas dicas que podem ajudar você a criar uma rotina! 🥤",

    curiosidades: "Você sabia que a fórmula química da água é H₂O? Que interessante! 🔬",

    meta: "Vamos conhecer uma referência educativa para sua rotina? 💧",

    lembretes: "Escolha horários que combinem com seu dia. Vou ajudar você a lembrar! ⏰",

    calendario: "Cada registro representa um momento de cuidado com você! ✨",

    completo: "Oba! Mais um dia registrado! Continue cuidando de você! 💙",

    lembreteCriado: "Prontinho! Seu horário foi adicionado. Vamos nessa! 💧",

    voltou: "Que bom ter você por aqui novamente! Vamos continuar? 💙"
};

function falarComoGota(mensagem) {
    if (!gotaSpeech) return;

    gotaSpeech.style.opacity = "0";

    setTimeout(() => {
        gotaSpeech.textContent = mensagem;
        gotaSpeech.style.opacity = "1";
    }, 180);
}

const sectionMessages = {
    inicio: gotaMessages.inicio,
    beneficios: gotaMessages.beneficios,
    dicas: gotaMessages.dicas,
    curiosidades: gotaMessages.curiosidades,
    meta: gotaMessages.meta,
    lembretes: gotaMessages.lembretes,
    calendario: gotaMessages.calendario
};

document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
        const section = link.getAttribute("href").replace("#", "");

        if (sectionMessages[section]) {
            falarComoGota(sectionMessages[section]);
        }
    });
});


// ==========================================
// ESTIMATIVA DE HIDRATAÇÃO
// ==========================================

const goalForm = document.getElementById("goalForm");
const estimateResult = document.getElementById("estimateResult");

goalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const age = Number(document.getElementById("age").value);
    const weight = Number(document.getElementById("weight").value);

    if (!Number.isFinite(age) || !Number.isFinite(weight) ||
        age < 1 || age > 120 || weight <= 0 || weight > 300) {

        estimateResult.innerHTML = `
            <span class="result-icon">💧</span>
            <h3>Confira seus dados</h3>
            <p>Informe uma idade e um peso válidos.</p>
        `;

        return;
    }

    if (age < 18) {
        estimateResult.innerHTML = `
            <span class="result-icon">💙</span>
            <h3>Vamos cuidar da sua hidratação!</h3>

            <p>
                Para menores de 18 anos, não usamos uma
                fórmula de adultos. A quantidade adequada
                depende da idade, alimentação, atividades
                e outras características individuais.
            </p>

            <p>
                Converse com um responsável ou profissional
                de saúde para conhecer uma referência adequada.
            </p>
        `;

        falarComoGota(
            "Cada pessoa tem necessidades diferentes. O importante é cuidar de você! 💙"
        );

        return;
    }

    // Referência educativa aproximada para adultos.
    // Não representa prescrição individual.

    const estimatedMl = weight * 35;
    const liters = (estimatedMl / 1000).toFixed(2);

    estimateResult.innerHTML = `
        <span class="result-icon">💧</span>

        <h3>Uma referência para você</h3>

        <span class="result-number">
            ${liters} litros por dia
        </span>

        <p>
            Equivalente aproximado a ${Math.round(estimatedMl)} ml.
        </p>

        <p>
            É uma estimativa educativa, não uma meta obrigatória.
            A necessidade real pode variar.
        </p>
    `;

    falarComoGota(
        "Prontinho! Agora você conhece uma referência. Lembre-se de respeitar suas necessidades! 💙"
    );
});


// ==========================================
// LEMBRETES
// ==========================================

const reminderForm = document.getElementById("reminderForm");
const reminderTime = document.getElementById("reminderTime");
const reminderList = document.getElementById("reminderList");

const notificationButton = document.getElementById("notificationButton");
const notificationStatus = document.getElementById("notificationStatus");

let reminders = JSON.parse(
    localStorage.getItem("gotaReminders") || "[]"
);

let notifiedToday = JSON.parse(
    localStorage.getItem("gotaNotifiedToday") || "{}"
);

function saveReminders() {
    localStorage.setItem(
        "gotaReminders",
        JSON.stringify(reminders)
    );
}

function renderReminders() {
    reminderList.innerHTML = "";

    reminders.forEach((time) => {
        const item = document.createElement("li");
        item.className = "reminder-item";

        const timeText = document.createElement("span");
        timeText.textContent = `💧 ${time}`;

        const removeButton = document.createElement("button");

        removeButton.className = "remove-reminder";
        removeButton.type = "button";
        removeButton.textContent = "Remover";

        removeButton.addEventListener("click", () => {
            reminders = reminders.filter(
                (reminder) => reminder !== time
            );

            saveReminders();
            renderReminders();
        });

        item.append(timeText, removeButton);
        reminderList.appendChild(item);
    });
}

reminderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const time = reminderTime.value;

    if (!time || reminders.includes(time)) {
        return;
    }

    reminders.push(time);
    reminders.sort();

    saveReminders();
    renderReminders();

    reminderTime.value = "";

    falarComoGota(gotaMessages.lembreteCriado);
});


// ==========================================
// PERMISSÃO DE NOTIFICAÇÕES
// ==========================================

notificationButton.addEventListener("click", async () => {

    if (!("Notification" in window)) {
        notificationStatus.textContent =
            "Seu navegador não oferece suporte a notificações.";

        return;
    }

    if (!window.isSecureContext) {
        notificationStatus.textContent =
            "Abra o projeto em HTTPS ou localhost para solicitar permissão.";

        return;
    }

    try {
        const permission = await Notification.requestPermission();

        if (permission === "granted") {

            notificationStatus.textContent =
                "Permissão concedida! Os avisos funcionarão enquanto a página estiver aberta.";

            notificationButton.textContent =
                "Notificações ativadas";

            new Notification("Gota 💧", {
                body: "Tudo pronto! Seus lembretes estão ativados."
            });

        } else if (permission === "denied") {

            notificationStatus.textContent =
                "Permissão negada. Você pode alterar isso nas configurações do navegador.";

        } else {

            notificationStatus.textContent =
                "Permissão não concedida. Você pode tentar novamente.";

        }

    } catch (error) {

        notificationStatus.textContent =
            "Não foi possível solicitar a permissão.";

    }
});


// ==========================================
// VERIFICAR HORÁRIOS
// ==========================================

function checkReminders() {

    if (
        !("Notification" in window) ||
        Notification.permission !== "granted"
    ) {
        return;
    }

    const now = new Date();

    const todayKey = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    const currentTime =
        `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    if (notifiedToday.date !== todayKey) {
        notifiedToday = {
            date: todayKey,
            times: []
        };
    }

    reminders.forEach((time) => {

        if (
            time === currentTime &&
            !notifiedToday.times.includes(time)
        ) {

            new Notification("Hora de beber água! 💧", {
                body: "O Gota passou para lembrar você de fazer uma pausa."
            });

            notifiedToday.times.push(time);

            localStorage.setItem(
                "gotaNotifiedToday",
                JSON.stringify(notifiedToday)
            );

        }

    });
}

renderReminders();
checkReminders();

setInterval(checkReminders, 15000);


// ==========================================
// CALENDÁRIO
// ==========================================

const calendarDays = document.getElementById("calendarDays");
const monthTitle = document.getElementById("monthTitle");

const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const completeToday = document.getElementById("completeToday");

let displayedDate = new Date();

let completedDays = JSON.parse(
    localStorage.getItem("gotaCompletedDays") || "[]"
);

function dateKey(year, month, day) {
    return [
        year,
        String(month + 1).padStart(2, "0"),
        String(day).padStart(2, "0")
    ].join("-");
}

function createDropSvg() {

    return `
        <svg
            class="drop-character"
            viewBox="0 0 100 100"
            role="img"
            aria-label="Dia concluído pelo Gota"
        >

            <path
                d="M50 5 C43 20 16 48 16 66 C16 86 31 98 50 98 C69 98 84 86 84 66 C84 48 57 20 50 5Z"
                fill="#4d91e5"
                stroke="#234b9b"
                stroke-width="3"
            />

            <ellipse
                cx="38"
                cy="63"
                rx="5"
                ry="7"
                fill="#142f68"
            />

            <ellipse
                cx="62"
                cy="63"
                rx="5"
                ry="7"
                fill="#142f68"
            />

            <circle cx="29" cy="73" r="5" fill="#d9ecff"/>
            <circle cx="71" cy="73" r="5" fill="#d9ecff"/>

            <path
                d="M40 78 Q50 88 60 78"
                fill="none"
                stroke="#142f68"
                stroke-width="3"
                stroke-linecap="round"
            />

            <path
                d="M35 31 Q43 20 52 17"
                fill="none"
                stroke="#ffffff"
                stroke-width="4"
                stroke-linecap="round"
                opacity=".7"
            />

        </svg>
    `;
}

function renderCalendar() {

    const year = displayedDate.getFullYear();
    const month = displayedDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    monthTitle.textContent =
        displayedDate.toLocaleDateString("pt-BR", {
            month: "long",
            year: "numeric"
        });

    calendarDays.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {

        const empty = document.createElement("div");

        empty.className = "calendar-empty";

        calendarDays.appendChild(empty);

    }

    let monthCompleted = 0;

    for (let day = 1; day <= daysInMonth; day++) {

        const key = dateKey(year, month, day);

        const completed = completedDays.includes(key);

        if (completed) {
            monthCompleted++;
        }

        const cell = document.createElement("button");

        cell.type = "button";
        cell.className = "calendar-day";

        const isToday =
            year === today.getFullYear() &&
            month === today.getMonth() &&
            day === today.getDate();

        if (isToday) {
            cell.classList.add("today");
        }

        if (completed) {

            cell.classList.add("completed");

            cell.innerHTML = createDropSvg();

            cell.setAttribute(
                "aria-label",
                `Dia ${day} concluído`
            );

        } else {

            const number = document.createElement("span");

            number.className = "day-number";
            number.textContent = day;

            cell.appendChild(number);

            cell.setAttribute(
                "aria-label",
                `Dia ${day}, não concluído`
            );

        }

        cell.addEventListener("click", () => {

            if (completed) {

                completedDays = completedDays.filter(
                    (item) => item !== key
                );

            } else {

                completedDays.push(key);

            }

            localStorage.setItem(
                "gotaCompletedDays",
                JSON.stringify(completedDays)
            );

            renderCalendar();

        });

        calendarDays.appendChild(cell);

    }

    completedCount.textContent = monthCompleted;
    totalCount.textContent = completedDays.length;

}

prevMonth.addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() - 1);

    renderCalendar();

});

nextMonth.addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() + 1);

    renderCalendar();

});

completeToday.addEventListener("click", () => {

    const today = new Date();

    const key = dateKey(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    if (!completedDays.includes(key)) {

        completedDays.push(key);

        localStorage.setItem(
            "gotaCompletedDays",
            JSON.stringify(completedDays)
        );

    }

    displayedDate = new Date(today);

    renderCalendar();

    falarComoGota(gotaMessages.completo);

});

renderCalendar();


// ==========================================
// FORMULÁRIO DE CONTATO
// ==========================================

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    contactStatus.textContent =
        "Mensagem registrada para demonstração. Este formulário ainda não envia dados.";

    contactForm.reset();

});


// ==========================================
// ANIMAÇÕES GSAP
// ==========================================

if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(
        ".info-card, .tip, .about-content, .goal-card, .reminder-card, .calendar-card"
    ).forEach((element) => {

        gsap.from(element, {

            opacity: 0,
            y: 28,
            duration: 0.7,
            ease: "power2.out",

            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true
            }

        });

    });

}
