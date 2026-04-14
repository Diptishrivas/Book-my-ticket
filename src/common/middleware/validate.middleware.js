import ApiError from '../error/ApiError.js';

const validate = (Dtoclass)=>{
     return (req,res,next)=>{
        const {errors, value} = Dtoclass.validate(req.body)
        if(errors){v
            throw ApiError.badRequest(errors.join("; "))
        }
        req.body = value;
        next();
     }

}

export default validate;