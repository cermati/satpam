const fullName = 'numeric';

const validate = val => {
  if (typeof val === 'boolean') {
    return false;
  }

  if (val) {
    return !isNaN(Number(val));
  }

  return true;
};

const message = '<%= propertyName %> must be a number.';

export default { fullName, validate, message };
