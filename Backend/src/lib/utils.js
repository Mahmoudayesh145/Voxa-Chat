const jwt= require("jsonwebtoken");

exports.generateToken = (userid,res) => {
    const token = jwt.sign(
        {id: userid},
        process.env.JWT_SECRET,
        {expiresIn: "7d"}
    ) ;
    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "development" ? false : true, 
    }) ;
    return token ;
}