
// Очередь пациентов
let queue = [];
let currentNumber = 0;

// Находим элементы страницы
const queueForm = document.getElementById("queueForm");
const patientName = document.getElementById("patientName");
const currentNumberElement = document.getElementById("currentNumber");
const yourNumberElement = document.getElementById("yourNumber");
const waitTimeElement = document.getElementById("waitTime");
const queueList = document.getElementById("queueList");

// Создаём кнопку обслуживания
const staffButton = document.createElement("button");
staffButton.textContent = "Обслужить следующего пациента";
staffButton.style.marginTop = "15px";

document.querySelectorAll(".card")[1].appendChild(staffButton);

// Добавление пациента
queueForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = patientName.value.trim();

    if (!validateName(name)) {
        alert("Введите правильное имя!");
        return;
    }

    const number = getNextNumber(queue);

    queue.push({
        name: name,
        number: number,
        status: "Waiting"
    });

    const waitingBefore = getWaitingPeople(queue).length - 1;

    yourNumberElement.textContent = number;
    waitTimeElement.textContent =
        calculateWaitTime(waitingBefore) + " минут";

    patientName.value = "";

    updateQueue();
});

// Обслуживание пациента
staffButton.addEventListener("click", function() {
    const nextPatient = getNextPatient(queue);

    if (!nextPatient) {
        alert("Очередь пуста!");
        return;
    }

    nextPatient.status = "Served";
    currentNumber = nextPatient.number;

    updateQueue();
});

// Обновление экрана
function updateQueue() {
    currentNumberElement.textContent = currentNumber;
    queueList.innerHTML = "";

    const waiting = getWaitingPeople(queue);

    waiting.forEach(function(person) {
        const li = document.createElement("li");

        li.textContent =
            person.number + ". " + person.name +
            " — Ожидает";

        queueList.appendChild(li);
    });
}
