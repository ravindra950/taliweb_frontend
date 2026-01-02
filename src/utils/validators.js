export const validateLogin = ({ email, password }) => {
  if (!email || !password) {
    return "Email and password are required";
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return "Invalid email format";
  }

  return null;
};

export const validateAssignment = ({ title, description, dueDate }) => {
  if (!title || !description || !dueDate) {
    return "All fields are required";
  }

  if (new Date(dueDate) < new Date()) {
    return "Due date must be in the future";
  }

  return null;
};

export const validateSubmission = (answer) => {
  if (!answer || answer.trim().length < 10) {
    return "Answer must be at least 10 characters";
  }

  return null;
};
