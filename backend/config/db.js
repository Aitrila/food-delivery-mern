import mongoose from "mongoose"
export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://Aitrila:123409@cluster0.sicputg.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}