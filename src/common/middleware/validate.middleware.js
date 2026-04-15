import ApiError from "../../utils/api-error.js";

const validate = (DtoClass) => {
  return (req, res, next) => {
    const { isValid, value, errors } = DtoClass.validate(req.body);

    if (!isValid) {
      return next(ApiError.badRequest(errors.join(", ")));
    }

    req.body = value;
    next();
  };
};

export default validate;