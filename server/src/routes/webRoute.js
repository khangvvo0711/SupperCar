import express from "express";
import user from '../controllers/userControllder.js'

const router = express.Router()
const initWebRoute = (app) => {

    router.post('/super-car-k/authen/login', user.getUser)
    router.post('/super-car-k/authen/register', user.insertUser)


    return app.use('/', router)
}
export default initWebRoute