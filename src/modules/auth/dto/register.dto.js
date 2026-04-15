import joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class RegisterDto extends BaseDto {
  static schema = joi.object({
    name: joi.string().trim().min(2).max(50).required(),
    email: joi.string().email().lowercase().required(),
    password: joi
      .string()
      .min(8)
      .message("Password must contain 8 characters minimum")
      .required(),
    role: joi.string().valid("user", "admin").default("user"),
  });
}

export default RegisterDto;