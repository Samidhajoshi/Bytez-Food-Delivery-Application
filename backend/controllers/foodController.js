import foodModel from "../models/foodModel.js";
import fs from "fs";

// add food item
const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        image: image_filename,
        category: req.body.category,
    });
    try {
        await food.save();
        res.json({ success: true, message: "Food item added successfully" });
    } catch (error) {
        console.error("Error saving food item:", error);
        return res.status(500).json({ success: false, message: "Failed to add food item" });
    }
};

// food list
const listFood = async (req, res) => {
    try {
        const foodItems = await foodModel.find({});
        res.json({ success: true, data: foodItems });
    } catch (error) {
        console.error("Error fetching food items:", error);
        return res.status(500).json({ success: false, message: "Failed to fetch food items" });
    }
};

// remove food item
const removeFood = async (req, res) => {
    try {
        const foodItem = await foodModel.findById(req.body.id);
        if (!foodItem) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }
        // delete the image file
        fs.unlink(`uploads/${foodItem.image}`, () => {});
        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food item removed successfully" });
    } catch (error) {
        console.error("Error removing food item:", error);
        return res.status(500).json({ success: false, message: "Failed to remove food item" });
    }
};

// update food item
const updateFood = async (req, res) => {
    try {
        const { id } = req.params;
        const foodItem = await foodModel.findById(id);
        if (!foodItem) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }

        const updateData = {
            name: req.body.name || foodItem.name,
            description: req.body.description || foodItem.description,
            price: req.body.price || foodItem.price,
            category: req.body.category || foodItem.category,
        };

        // if a new image was uploaded, delete old and use new
        if (req.file) {
            fs.unlink(`uploads/${foodItem.image}`, () => {});
            updateData.image = req.file.filename;
        }

        await foodModel.findByIdAndUpdate(id, updateData);
        res.json({ success: true, message: "Food item updated successfully" });
    } catch (error) {
        console.error("Error updating food item:", error);
        return res.status(500).json({ success: false, message: "Failed to update food item" });
    }
};

export { addFood, listFood, removeFood, updateFood };