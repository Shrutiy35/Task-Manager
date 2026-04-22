export const sanitize = (value) =>
  value
    .toString()
    .trim()
    .replace(/<|>/g, "")
    .replace(/\s+/g, " ");

export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePassword = (password) => password.length >= 5;

export const validateTitle = (title) => title.trim().length > 0;
