import User from "./auth.model.js"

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

export default{ register }