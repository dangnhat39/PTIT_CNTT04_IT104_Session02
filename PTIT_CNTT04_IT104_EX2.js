function greetingWithuWeather(name, weather) {
    if (weather === "sunny") {
        return `Chao ${name}!Hom nay troi nang tuyet voi!`;
    } else if (weather === "rainy") {
        return `Chao ${name}! Hom nay troi mua,hay mang theo o!`;
    } else {
        return `Chao ${name}! Hom nay thoi tiet k xac dinh.`;
    }
}

console.log(greetingWithWeather("Vinh", "sunny")); 
console.log(greetingWithWeather("Tung", "rainy")); 
console.log(greetingWithWeather("Hung", "cloudy"));  


