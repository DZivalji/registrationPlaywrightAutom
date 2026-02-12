import { v4 as uuidv4 } from 'uuid';

export function generateValidRegistrationData() {
  const id = uuidv4();

  return {
    firstName: `User_${id}`,
    lastName: `Lastname_${id}`,
    email: `user_${id}@email.com`,
    phone: '091111111',
    street: 'Vukovarska 11',
    city: 'Split',
    zip: '21000',
    password: 'Test123!',
    confirmPassword: 'Test123!'
  };
}

export function generateSecondValidUser() {
  const id = uuidv4();

  return {
    firstName: `User_${id}`,
    lastName: `Lastname_${id}`,
    email: `user_${id}@email.com`,
    phone: '091111111',
    street: 'Vukovarska 22',
    city: 'Split',
    zip: '21000',
    password: 'Test123!',
    confirmPassword: 'Test123!'
  };
}

export function generateInvalidRegistrationData() {
  const id = uuidv4();

  return {
    invalid_email: {
      firstName: `User_${id}`,
      lastName: `Lastname_${id}`,
      email: 'testemail.com',
      phone: '091111111',
      street: 'Vukovarska 11',
      city: 'Split',
      zip: '21000',
      password: 'Test123!',
      confirmPassword: 'Test123!'
    },

    mismatched_passwords: {
      firstName: `User_${id}`,
      lastName: `Lastname_${id}`,
      email: `user_${id}@email.com`,
      phone: '091111111',
      street: 'Vukovarska 11',
      city: 'Split',
      zip: '21000',
      password: 'Test123!',
      confirmPassword: 'WrongPassword123!'
    }
  };
}
