import app from "./app/app.js";
import { config } from "./config/env.js";
import connectDB from "./config/db.js";
import { error } from "node:console";



const serverStart = async (): Promise<void> => {
    try {
        await connectDB()
        const server = app.listen(config.PORT, () => {
            console.log(`server is start at port no ${config.PORT}`)
        })
        server.on("error", () => {
            console.error("server error", error);
            process.exit(1)
        })
    } catch (error) {
        console.error("server startup fail", error)
        process.exit(1)
    }
}
void serverStart();