// Form validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  return null;
};

export const validateName = (name) => {
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters';
  }
  if (name.trim().length > 50) {
    return 'Name must be less than 50 characters';
  }
  return null;
};

export const validateEventTitle = (title) => {
  if (title.trim().length < 3) {
    return 'Event title must be at least 3 characters';
  }
  if (title.trim().length > 100) {
    return 'Event title must be less than 100 characters';
  }
  return null;
};

export const validateEventDescription = (description) => {
  if (description.trim().length < 10) {
    return 'Description must be at least 10 characters';
  }
  if (description.trim().length > 5000) {
    return 'Description must be less than 5000 characters';
  }
  return null;
};

export const validateEventCapacity = (capacity) => {
  const num = parseInt(capacity, 10);
  if (isNaN(num) || num < 1) {
    return 'Capacity must be a positive number';
  }
  if (num > 10000) {
    return 'Capacity cannot exceed 10,000';
  }
  return null;
};

export const validateEventDate = (date) => {
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return 'Event date must be in the future';
  }
  return null;
};

export const validateLocation = (location) => {
  if (location.trim().length < 2) {
    return 'Location must be at least 2 characters';
  }
  if (location.trim().length > 100) {
    return 'Location must be less than 100 characters';
  }
  return null;
};

// Form validation object
export const validateForm = (formData, type = 'login') => {
  const errors = {};

  switch (type) {
    case 'login':
      if (!formData.email) {
        errors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        errors.email = 'Invalid email format';
      }
      if (!formData.password) {
        errors.password = 'Password is required';
      }
      break;

    case 'register':
      if (!formData.name) {
        errors.name = 'Name is required';
      } else {
        const nameError = validateName(formData.name);
        if (nameError) errors.name = nameError;
      }
      if (!formData.email) {
        errors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        errors.email = 'Invalid email format';
      }
      if (!formData.password) {
        errors.password = 'Password is required';
      } else {
        const passwordError = validatePassword(formData.password);
        if (passwordError) errors.password = passwordError;
      }
      if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
      if (!formData.role) {
        errors.role = 'Please select a role';
      }
      break;

    case 'event':
      if (!formData.title) {
        errors.title = 'Event title is required';
      } else {
        const titleError = validateEventTitle(formData.title);
        if (titleError) errors.title = titleError;
      }
      if (!formData.description) {
        errors.description = 'Description is required';
      } else {
        const descError = validateEventDescription(formData.description);
        if (descError) errors.description = descError;
      }
      if (!formData.date) {
        errors.date = 'Date is required';
      } else {
        const dateError = validateEventDate(formData.date);
        if (dateError) errors.date = dateError;
      }
      if (!formData.time) {
        errors.time = 'Time is required';
      }
      if (!formData.location) {
        errors.location = 'Location is required';
      } else {
        const locError = validateLocation(formData.location);
        if (locError) errors.location = locError;
      }
      if (!formData.capacity) {
        errors.capacity = 'Capacity is required';
      } else {
        const capError = validateEventCapacity(formData.capacity);
        if (capError) errors.capacity = capError;
      }
      break;

    default:
      break;
  }

  return errors;
};

const validators = {
  validateEmail,
  validatePassword,
  validateName,
  validateEventTitle,
  validateEventDescription,
  validateEventCapacity,
  validateEventDate,
  validateLocation,
  validateForm,
};

export default validators;
