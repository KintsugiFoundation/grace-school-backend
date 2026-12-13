import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

function jwtTokens({ _id, user_name, user_email, user_role }) {
    const user = {
        user_id: _id.toString(),
        user_name,
        user_email,
        user_role
    };

    const accessToken = jwt.sign(
        user,
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
        user,
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: '14d' }
    );

    return { accessToken, refreshToken };
}

export { jwtTokens };