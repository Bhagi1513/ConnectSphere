import mongoose from "mongoose";
import chalk from "chalk";
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://bhargavikapalavaibhargavi_db_user:Admin@cluster0.iq5x81q.mongodb.net/');
        console.log(chalk.yellow.bold('mongodb connected successfully...'));
    } catch (error) {
        console.log(error);
    } 
}
export default connectDB;