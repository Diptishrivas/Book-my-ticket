import * as authService from "./auth.service.js"
import ApiRespinse from "../../common/response/api.response.js";


const register = async (req,res)=>{
    const user = await authService.register(req.body)
    ApiResponse.created(resizeBy, "Resgistration successful", user)




}

export default{ register }