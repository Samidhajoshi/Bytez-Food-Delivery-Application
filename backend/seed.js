import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
import foodModel from "./models/foodModel.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const seedData = [
    { name: "Rosy Rasmalai", image: "rosy_rasmalai.jpg", price: 250, description: "Everything is Delicious in Pink! Sweet, soft and fresh rosy Rasmalai", category: "Dessert" },
    { name: "Strawberry Pastry", image: "strawberry_pastry.jpg", price: 299, description: "It's Berry Delicious! Try this fresh pastry with Sweet strawberries", category: "Dessert" },
    { name: "Chocolate Pastry", image: "chocolate_pastry.jpg", price: 315, description: "Baked with love and chocolate! Your mouth will thank you", category: "Dessert" },
    { name: "Donuts", image: "donuts.jpg", price: 244, description: "Do-Nut skip this! Try these chocolate glazed donuts", category: "Dessert" },
    { name: "Non Veg Biryani", image: "briyani.jpg", price: 199, description: "Trust me bro! you gotta try this delicious Biryani", category: "Non-Veg" },
    { name: "Tandoori Chicken", image: "tandoori_chicken.jpg", price: 267, description: "You'll Love this chick — perfectly marinated and grilled", category: "Non-Veg" },
    { name: "Non Veg Thali", image: "non_veg_thali.png", price: 487, description: "Chicken Rice, Mutton Curry, Chilli chicken — are you convinced?", category: "Non-Veg" },
    { name: "Butter Chicken", image: "Butter_chicken.png", price: 255, description: "If you're done buttering up that chick, try our Butter Chicken", category: "Non-Veg" },
    { name: "Paneer Tikka", image: "paneer_tikka.jpg", price: 189, description: "Tick that Paneer Tikka — smoky, spiced perfection", category: "Veg" },
    { name: "Veg Thali", image: "veg_thali.jpg", price: 330, description: "A complete vegetarian feast — just order it!", category: "Veg" },
    { name: "Chole Bhature", image: "chole_bhature.png", price: 120, description: "There's nothing Chole Bhature can't fix", category: "Veg" },
    { name: "Palak Paneer", image: "palak_paneer.png", price: 156, description: "Listen to your mom and eat some green vegetables", category: "Veg" },
    { name: "Chicken Shwarma Roll", image: "chicken_shwarma_roll.jpg", price: 169, description: "Chicken + Shwarma + Roll = Pure bliss", category: "Rolls" },
    { name: "Paneer Tikka Roll", image: "paneer_roll.png", price: 159, description: "Paneer + Tikka + Roll — vegetarian delight", category: "Rolls" },
    { name: "Chilli Noodles Manchurian", image: "chilli_noodles_manchurian.jpg", price: 144, description: "Never say No to noodles — especially these spicy ones", category: "Chineese" },
    { name: "Ramen Bowl", image: "ramen_bowl.jpg", price: 178, description: "Yes we know it's Japanese, but it's incredibly good", category: "Chineese" },
    { name: "Chicken Momo", image: "chicken_momo.jpg", price: 78, description: "It's Momo not Momos — steamed perfection", category: "Chineese" },
    { name: "Sweet Corn Pizza", image: "sweet_corn_pizza.jpg", price: 134, description: "Pizzazz has Pizza in it — try this unique sweet corn pizza", category: "Pizza" },
    { name: "Cheese Burst Pizza", image: "cheeseburst_pizza.png", price: 178, description: "You can't go to Italy but you can eat a pizza", category: "Pizza" },
    { name: "Farmhouse Pizza", image: "farmhouse.png", price: 155, description: "You don't have a farmhouse but you can have a farmhouse pizza", category: "Pizza" },
    { name: "Salad Bowl", image: "salad.png", price: 133, description: "You can try eating healthy once in a while", category: "Salad" },
    { name: "Caesar Salad", image: "ceaser_salad.png", price: 166, description: "Don't worry you won't end up like Caesar after eating this", category: "Salad" },
    { name: "Grilled Chicken Sandwich", image: "grilled_chicken_sandwich.png", price: 123, description: "Hot, juicy grilled chicken between perfectly toasted bread", category: "Sandwich" },
    { name: "Grilled Cheese Sandwich", image: "sandwich.png", price: 99, description: "It's not that deep bro, just order — melted cheese perfection", category: "Sandwich" },
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB");

        const existing = await foodModel.countDocuments();
        if (existing > 0) {
            console.log(`Database already has ${existing} food items. Skipping seed.`);
            console.log("To re-seed, run: await foodModel.deleteMany({}) first.");
        } else {
            await foodModel.insertMany(seedData);
            console.log(`✅ Successfully seeded ${seedData.length} food items!`);
        }
    } catch (err) {
        console.error("Seed error:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
    }
}

seed();
