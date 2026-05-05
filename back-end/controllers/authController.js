import jwt from 'jsonwebtoken'


export const login = (req , res) => {
    try {
        const {login , password} = req.body ;

        // 2. Validate required fields
        if (!login || !password) {
            return res.status(400).json({
                success: false,
                message: 'login and password are required'
            });
        }

        const loginENV = process.env.LOGIN
        const passwordENV = process.env.PASSWORD

        if (login !== loginENV && password !== passwordENV) {
            res.status(200).json({
                success : false ,
                message : "login failed"
            })
        }
        const token = jwt.sign(
             { _id: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        )
        res.status(200).json({ success: true, token, message : "login success" })
    }
    catch (err) {
        console.log(err)
    }
}