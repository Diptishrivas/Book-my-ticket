import crypto from "crypto"

const generateResetToken = () =>{
    const rewToken = crypto.randomBytes(32).toString("hex")
    const hashedToken = crypto
    .createHash("sha256")
    .update(rewToken)
    .digest("hex")
    
}

export {
    generateResetToken
}

 