
// Нам ведь не нужен инпут? :)
let name = "Grzegosz";
let surname = "Brzęczyszczykiewicz";
let age = 30;
let status = true;

//Конструируем имейл
let e_mail = `${name.toLowerCase()}.${surname.toLowerCase()}@test.com`;

const d = new Date(); // Узнаем текущюю дату
let year = d.getFullYear(); // Оставляем год
let probableYerOfBirth = year - age; // Вычисляем вероятный год рождения

//Функция для выравнивания формата имени и фамилии
function correctName(data) {
    return data = data.toLowerCase().charAt(0).toUpperCase() + data.slice(1);
}

//форматируем имя и фамилию
name = correctName(name);
surname = correctName(surname);

//Собираем карточку 
let userCard = `USER CARD\nName: ${name}\nSurname: ${surname}\nYear of birth: ${probableYerOfBirth}\nStatus: ${status}\ne_mail: ${e_mail}`

//Выводим в консоль
console.log(userCard);
