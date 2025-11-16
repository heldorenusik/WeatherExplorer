/**
 * Generate funny weather-based suggestion
 */
function generateSuggestion(data) {
    const temp = Math.round(data.main.temp);
    const description = data.weather[0].description.toLowerCase();
    const wind = data.wind.speed;

    const suggestions = [];

    // Cold weather suggestions
    if (temp < 5) {
        suggestions.push(
            "Treat yourself with a big cup of hot beverage! ☕",
            "Time to break out the fuzzy socks and blanket fort! 🧦",
            "Perfect weather for cuddling up with a good book! 📚",
            "Your hot chocolate is calling your name! 🍫",
            "Embrace your inner penguin and stay cozy! 🐧"
        );
    } else if (temp < 15) {
        suggestions.push(
            "A warm sweater and hot tea sound perfect right now! 🧶",
            "Perfect weather for soup - the universe agrees! 🍲",
            "Time to channel your inner cozy vibes! 🕯️",
            "Grab a blanket and pretend you're a burrito! 🌯"
        );
    }
    // Hot weather suggestions
    else if (temp > 30) {
        suggestions.push(
            "Ice cream is basically a survival tool right now! 🍦",
            "Time to become best friends with your air conditioner! ❄️",
            "Stay hydrated or risk becoming a human raisin! 💧",
            "Perfect excuse to eat all the popsicles! 🍡",
            "Find shade or become a puddle! ☀️"
        );
    } else if (temp > 25) {
        suggestions.push(
            "Beach day? More like 'find any body of water' day! 🏖️",
            "Your fan is your new best friend! 💨",
            "Time to test if you can fry an egg on the sidewalk! 🍳",
            "Stay cool like a cucumber (literally, eat cucumbers)! 🥒"
        );
    }
    // Rainy weather suggestions
    if (description.includes("rain") || description.includes("drizzle")) {
        suggestions.push(
            "Perfect excuse to stay in and watch Netflix! 📺",
            "Time to break out those rain boots and splash in puddles! 🌧️",
            "The ducks are having a great day - join them! 🦆",
            "Cozy up with a blanket and pretend you're in a movie! 🎬"
        );
    }
    // Snowy weather suggestions
    if (description.includes("snow")) {
        suggestions.push(
            "Build a snowman or build a blanket fort - both are valid! ⛄",
            "Hot cocoa with marshmallows is basically mandatory! ☕",
            "Time to practice your best penguin walk! 🐧",
            "Perfect weather for making snow angels (or staying inside)! ❄️"
        );
    }
    // Windy weather suggestions
    if (wind > 7) {
        suggestions.push(
            "Hold onto your hat or it's going to Narnia! 🎩",
            "Perfect day to test if you can fly a kite (or yourself)! 🪁",
            "The wind is just nature's way of giving you a free blow-dry! 💨",
            "Time to practice your superhero cape pose! 🦸"
        );
    }
    // Sunny/clear weather suggestions
    if (description.includes("clear") || description.includes("sunny")) {
        suggestions.push(
            "The sun is out, time to charge your solar panels (aka yourself)! ☀️",
            "Perfect day for a picnic or pretending to be a plant! 🌻",
            "Vitamin D is free today - go get some! 🌞",
            "The weather gods are smiling - enjoy it! 😎"
        );
    }
    // Cloudy weather suggestions
    if (description.includes("cloud") && !suggestions.length) {
        suggestions.push(
            "Cloudy with a chance of... staying cozy inside! ☁️",
            "Perfect lighting for photos - nature's softbox! 📸",
            "The clouds are just fluffy pillows in the sky! ☁️",
            "Time to find shapes in the clouds (or make some up)! 🎨"
        );
    }
    // Default suggestions if nothing matched
    if (suggestions.length === 0) {
        suggestions.push(
            "The weather is being mysterious - time for an adventure! 🗺️",
            "Perfect day to do... whatever you want! 🎯",
            "Weather is weather - make the best of it! 🌈",
            "Time to check if your weather app is pranking you! 😄"
        );
    }

    // Return a random suggestion
    return suggestions[Math.floor(Math.random() * suggestions.length)];
}
