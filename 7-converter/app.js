/*
Написать функцию, которая получает на вход 3 параметра:

    суммой средств - 1000
    валютой средств - руб
    целевой валютой - $

Возвращает число в новой валюте, если конвертация поддерживается, 
или null, если нет. Ставки конвертации хранятся внутри функции.
*/

function converter(deposit, currency, targetCur) {
    const RUB_IN_ONE_USD = 73;
    const USD_IN_ONE_RUB = 0.014;
    const RUB_IN_ONE_EUR = 85;
    const EUR_IN_ONE_RUB = 0.012;
    const USD_IN_ONE_EUR = 1.16;
    const EUR_IN_ONE_USD = 0.86;

    switch(true) {
        case currency === 'RUB':
            {
                if (targetCur === 'USD') {
                    return deposit / RUB_IN_ONE_USD;
                } else if (targetCur === 'EUR') {
                    return deposit / RUB_IN_ONE_EUR;
                } else {
                    return null;
                }
            };
        case currency === 'USD':
            {
                if (targetCur === 'RUB') {
                    return deposit / USD_IN_ONE_RUB;
                } else if (targetCur === 'EUR') {
                    return deposit / USD_IN_ONE_EUR;
                } else {
                    return null;
                }
            };
        case currency === 'EUR':
            {
                if (targetCur === 'RUB') {
                    return deposit / EUR_IN_ONE_RUB;
                } else if (targetCur === 'USD') {
                    return deposit / EUR_IN_ONE_USD;
                } else {
                    return null;
                }
            };
        default:
            {
                return null;
            }
    }
}