const mes = prompt('Напишите свой язык');

switch(mes) {
    case 'en':
        console.log('Good afternoon!');
        break;
    case 'ru':
        console.log('Добрый день!');
        break;
    case 'de':
        console.log('Gutten tag!');
        break;
    default:
        console.log('Некорректные данные');
}