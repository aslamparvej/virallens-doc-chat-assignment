import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;
console.log(Number(process.env.PORT));

app.listen(PORT, ()=>{
    console.log(`ViralLens API running on port ${PORT}`);
});