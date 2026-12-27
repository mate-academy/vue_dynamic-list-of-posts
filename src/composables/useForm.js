import { reactive } from 'vue';

export const useForm = (initialValues, validators) => {
  const values = reactive({ ...initialValues });
  const errors = reactive({});

  const clearError = (field) => {
    delete errors[field];
  };

  const clearErrors = () => {
    Object.keys(errors).forEach(clearError);
  };

  const validate = () => {
    clearErrors();

    Object.keys(validators).forEach((field) => {
      values[field] = values[field].trim();

      const message = validators[field](values[field]);

      if (message) {
        errors[field] = message;
      }
    });

    return Object.keys(errors).length === 0;
  };

  return { values, errors, validate, clearError, clearErrors };
};
