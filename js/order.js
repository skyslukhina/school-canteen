'use strict';

const orderForm = document.getElementById('orderForm');
const selectedDishInput = document.getElementById('selectedDish');
const orderPrice = document.getElementById('orderPrice');
const orderSummary = document.getElementById('orderSummary');
const studentNameInput = document.getElementById('studentName');
const studentClassSelect = document.getElementById('studentClass');
const quantityInput = document.getElementById('quantity');
const commentInput = document.getElementById('comment');

let selectedDish = null;

function isValidQuantity(value) {
    if (value === null || value === undefined) return false;
    const text = String(value).trim();
    if (text === '') return false;
    const num = Number(text);
    if (!Number.isInteger(num)) return false;
    return num >= 1 && num <= 5;
}

function updatePricePreview() {
    if (!selectedDish) {
        orderPrice.textContent = 'Вартість: оберіть страву';
        return;
    }
    if (isValidQuantity(quantityInput.value)) {
        const qty = Number(String(quantityInput.value).trim());
        const total = selectedDish.price * qty;
        orderPrice.textContent = `Вартість: ${total} грн (${qty} × ${selectedDish.price} грн)`;
    } else {
        orderPrice.textContent = `Ціна за порцію: ${selectedDish.price} грн`;
    }
}

function selectDish(dish) {
    selectedDish = dish;
    selectedDishInput.value = dish.name;
    setFieldError('selectedDish', '');
    updatePricePreview();
    orderSummary.hidden = true;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorMap = {
        studentName: 'nameError',
        studentClass: 'classError',
        selectedDish: 'dishError',
        quantity: 'quantityError'
    };
    const error = document.getElementById(errorMap[fieldId]);
    if (input) input.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
}

function validateOrder() {
    let valid = true;

    const cleanName = studentNameInput.value.trim();
    if (cleanName.length < 2) {
        setFieldError('studentName', "Введіть ім'я учня (щонайменше 2 символи).");
        valid = false;
    } else {
        setFieldError('studentName', '');
    }

    const chosenClass = studentClassSelect.value.trim();
    if (!chosenClass) {
        setFieldError('studentClass', 'Оберіть клас зі списку.');
        valid = false;
    } else {
        setFieldError('studentClass', '');
    }

    if (!selectedDish || !selectedDishInput.value.trim()) {
        setFieldError('selectedDish', 'Спочатку оберіть страву в меню кнопкою «Замовити».');
        valid = false;
    } else {
        setFieldError('selectedDish', '');
    }

    if (!isValidQuantity(quantityInput.value)) {
        setFieldError('quantity', 'Вкажіть цілу кількість порцій від 1 до 5.');
        valid = false;
    } else {
        setFieldError('quantity', '');
    }

    return valid;
}

function calculateTotal() {
    if (!selectedDish || !isValidQuantity(quantityInput.value)) {
        return null;
    }
    return selectedDish.price * Number(String(quantityInput.value).trim());
}

function resetConfirmation() {
    orderSummary.hidden = true;
    updatePricePreview();
}

orderForm.addEventListener('input', resetConfirmation);
orderForm.addEventListener('change', resetConfirmation);

orderForm.addEventListener('submit', event => {
    event.preventDefault();
    orderSummary.hidden = true;

    if (!validateOrder()) {
        return;
    }

    const total = calculateTotal();
    const qty = Number(String(quantityInput.value).trim());
    const name = studentNameInput.value.trim();
    const cls = studentClassSelect.value;
    const comment = commentInput.value.trim();

    orderSummary.replaceChildren();

    const title = document.createElement('strong');
    title.textContent = 'Дані перевірено. Навчальне замовлення сформовано. Замовлення не надіслано.';

    const details = document.createElement('p');
    details.textContent = `Учень: ${name} (${cls}) · Страва: ${selectedDish.name} × ${qty} шт. · Разом: ${total} грн`;

    orderSummary.append(title, details);

    if (comment) {
        const note = document.createElement('p');
        note.textContent = `Коментар: ${comment}`;
        orderSummary.append(note);
    }

    orderSummary.hidden = false;
});

window.CanteenOrder = { selectDish, isValidQuantity };
