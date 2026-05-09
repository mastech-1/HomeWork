/* 
addressLat - адрес назначения lat (например: 10)
addressLong - адрес назначения long
positionLat - текущее положение пользователя lat
positionLong - текущее положение пользователя long 
*/

let addressLat = 10;
let addressLong = 10;
let positionLat = 30;
let positionLong = 50;
let aSquare = (positionLat - addressLat) * (positionLat - addressLat);
let bSquare = (positionLong - addressLong) * (positionLong - addressLong);
let distance = Math.sqrt(aSquare + bSquare);

console.log('Расстояние от текущего месторасположения до назначения: ' + distance);