import User from '../../models/User.js'

export const loginUser = async (req, res) => {
    const { email, password } = req.body

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(200).json({ ok: false, msg: 'Email not found' })
        }

        // Plain-text password check
        if (user.password !== password) {
            return res.status(200).json({
                ok: false,
                msg: 'Incorrect Password',
            })
        }

        return res.status(200).json({
            ok: true,
            user: user,
            msg: 'User Logged',
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            ok: false,
            msg: 'An error occurred, contact an administrator',
        })
    }
}
