import joi from "joi";

class BaseDto {
  static schema = joi.object({});

  static validate(data) {
    const { error, value } = this.schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return {
        isValid: false,
        errors: error.details.map((d) => d.message),
      };
    }

    return {
      isValid: true,
      value,
    };
  }
}

export default BaseDto;