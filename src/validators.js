function isRequired(value) {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== undefined && value !== null;
}

function normalizeUsername(username) {
  if (typeof username !== 'string') {
    throw new Error('Username phải là chuỗi');
  }
  return username.trim();
}

function isValidOrangeHRMUsername(username) {
  if (typeof username !== 'string') return false;
  return username.trim().length >= 5;
}

function isValidOrangeHRMPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

module.exports = {
  isRequired,
  normalizeUsername,
  isValidOrangeHRMUsername,
  isValidOrangeHRMPassword,
};