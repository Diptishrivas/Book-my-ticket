import validate from "../../common/middleware/validate.middleware.js";
import ApiError from "../../utils/api-error.js"
import { generateAccessToken, generateRefreshToken, generateResetToken, verifyRefreshToken } from "../../utils/jwt.utils.js"
import User from "./auth.model.js"

const hashToken = (token)=> crypto
.createHash("sha256")
.update(rawToken)
.digest("hex");

const register = async (name,email,password,role)=>{
    const existing = await User.findOne({email})
    if(existing) throw ApiError.conflict("Email already exists")
   

    const {rawToken, hashedToken} = generateVerificationToken()
    const User = await User.create({
        name,
        email,
        password,
        role,
        verificationToken: hashedToken
    })
     //send an email to user with token

     const userObj = User.toobject()
     delete userObj.password
     delete userObj.verificationToken


    

    return userObj



  
 

}


const login = async({email,password})=>{
    //take time an dfind user in db
    //then chekc if password is coreect
    //cheked if verified

    const user = await User.findOne({email}).select("+password")
    if(!user) throw ApiError.unauthorized("Invalid email or password")


        ///some i will check password

        if(!user.isverified){
            throw ApiError.forbidden("Please verify your email before loggingin")
        }

        const accesstoken = generateAccessToken({id: user._id, role: user.role});
        const refreshToken = generateRefreshToken({id: user._id})
        user.refreshToken = hashToken(refreshToken);
        await user.save({validateBeforeSave: false})

        const userObj = user.toObject()
        delete userObj.password
        delete userObj.refreshToken
        //cookies

        return {user: userObj, accesstoken, refreshtoken}





};

const refresh = async (token) =>{
    if(!token) throw ApiError.unauthorized("Refresh token is required");
    const decode = verifyRefreshToken(token)
    const user = await User.findById(decode.id).select("+refreshToken")
    if(!user) throw ApiError.unauthorized("User not found")

      if(user.refreshToken !== hashToken(token)){
        throw ApiError.unauthorized("Invalid refresh token");
      }

      generateAccessToken({id: user._id, role: user.role})

      return {accesstoken};

};

const logout = async (userId)=>{
    // const user = await User.findById(userId);
    // if (!user) throw ApiError.unauthorized("User not found");

    // user.refreshToken = undefined;
    // await user.save({validateBeforeSave: false});
    await User.findByIdAndUpdate(userId, {refreshToken: null})
        
}
const forgotPassword = async (email) =>{
     const  user =await User.findOne({email})
        if(!user) throw ApiError.notFound("User not found");
}
    const {rawToken, hashedToken} = generateResetToken(
    user.resetPasswordtoken = hashedToken,
    user.resetpasswwordExpires = Date.now() + 10 * 60 * 1000

    await user.save()

    )

export default{ register }