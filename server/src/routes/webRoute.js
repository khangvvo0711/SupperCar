import express from "express";
import user from '../controllers/userControllder.js'
import auth from '../../middleware/jwt.js'

const router = express.Router()
const initWebRoute = (app) => {

    router.post('/authen/login', user.getUser)
    router.post('/authen/register', user.insertUser)
    router.post('/update-profile', auth.authMiddleware, user.updateInf)
    router.get('/authen/check-auth', auth.authMiddleware, user.getAuthUser);
    router.get('/logout', auth.authMiddleware, user.logout)

    return app.use('/super-car-k', router)
}
export default initWebRoute