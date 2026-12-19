import dotenv from "dotenv";
dotenv.config()

const config = {
    port: process.env.PORT || 8080,
    nodeEnv: process.env.NODE_ENV || "development"
}

if(!process.env.PORT || !process.env.NODE_ENV){
    throw new Error ("Faltan variables de entorno en el archivo .env")
}

export default config;