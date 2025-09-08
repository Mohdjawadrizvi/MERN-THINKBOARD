import express from express
import noteRoutes from './routes/notesRoutes'
import dotenv from dotenv;
import cors from cors
import { connectDB } from './config/db';



dotenv.config()



const PORT = process.env.PORT || 5001
let app = express();


app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
}))
app.use(/api/notes, noteRoutes)

connectDB.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is Runing on`, PORT)
    })
})

