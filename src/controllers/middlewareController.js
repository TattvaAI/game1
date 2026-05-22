import connection from '../config/connectDB';
import jwt from 'jsonwebtoken';
import md5 from 'md5';

const middlewareController = async(req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.redirect("/login");
    
    try {
        // Verify JWT statelessly
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);
        
        // Retrieve MD5 hash of the token as stored in DB
        const hashedToken = md5(token);
        
        // Verify token matches DB and user is active
        const [rows] = await connection.execute('SELECT `status` FROM `users` WHERE `phone` = ? AND `token` = ? AND `veri` = 1', [decoded.user.phone, hashedToken]);
        
        if (!rows || rows.length === 0) {
            res.clearCookie("auth");
            res.clearCookie("token");
            return res.redirect("/login");
        }
        
        if (rows[0].status == '1') {
            req.user = decoded.user;
            next();
        } else {
            res.clearCookie("auth");
            res.clearCookie("token");
            return res.redirect("/login");
        }
    } catch (error) {
        res.clearCookie("auth");
        res.clearCookie("token");
        return res.redirect("/login");
    }
}

export default middlewareController;