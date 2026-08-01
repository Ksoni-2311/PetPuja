export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });
console.log("result body",result);
console.log("result query",result.query);
console.log("result params",result.params);

    if (!result.success) {
      const errors = {};

      result.error.issues.forEach((issue) => {
        const fieldPath = issue.path.join(".");
        errors[fieldPath] = issue.message;
      });

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    const validatedData = result.data ?? {};

    if (validatedData.body !== undefined) {
      req.body = validatedData.body;
    }

   if (validatedData.params !== undefined) {
  Object.assign(req.params, validatedData.params);
}

    if (validatedData.query !== undefined) {
  Object.assign(req.query, validatedData.query);
}
    console.log("validatedData query",validatedData.query);
    next();
  };
};