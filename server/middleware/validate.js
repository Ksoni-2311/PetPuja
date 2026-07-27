export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    const resultparams = schema.safeParse(req.params);

    console.log("result");
    console.log(result);
    console.log("req.body");
    console.log(req.body);
    console.log("Params");
    console.log(resultparams);
    // console.log(req.params.id);

    if (!result.success) {
      const errors = {};

      result.error.issues.forEach((issue) => {
        errors[issue.path.join(".")] = issue.message;
      });

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    req.body = result.data;
    console.log("validation error",result.data);
    
    next();
  };
};