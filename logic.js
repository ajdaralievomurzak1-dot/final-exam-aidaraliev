
const MINUTES_PER_PERSON = 15;

// Расчёт времени ожидания
function calculateWaitTime(waitingPeople) {
    return waitingPeople * MINUTES_PER_PERSON;
}

// Получение следующего номера
function getNextNumber(queue) {
    if (queue.length === 0) {
        return 1;
    }

    return Math.max(...queue.map(person => person.number)) + 1;
}

// Проверка имени пациента
function validateName(name) {
    return name.trim().length >= 2;
}

// Получение ожидающих пациентов
function getWaitingPeople(queue) {
    return queue.filter(person => person.status === "Waiting");
}

// Получение следующего пациента
function getNextPatient(queue) {
    return queue.find(person => person.status === "Waiting") || null;
}
