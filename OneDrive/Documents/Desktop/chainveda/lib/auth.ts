// lib/auth.ts

// This is a mock database of users. In a real application, this would be
// in a secure database like Firebase Firestore or PostgreSQL.
const users = [
  { id: "user123", email: "farmer@test.com", password: "password", role: "farmer" },
  { id: "user456", email: "processor@test.com", password: "password", role: "processor" },
  { id: "user789", email: "distributor@test.com", password: "password", role: "distributor" },
  { id: "user101", email: "retailer@test.com", password: "password", role: "retailer" },
  { id: "user202", email: "consumer@test.com", password: "password", role: "consumer" },
  { id: "newuser", email: "new@test.com", password: "password", role: null }, // A new user with no role
];

/**
 * Simulates a login function.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves to the user object if credentials are correct, otherwise null.
 */
export const login = async (email, password) => {
  console.log(`Attempting to log in with email: ${email}`);
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    console.log("Login successful:", user);
    // In a real app, you would return a session token here.
    // For now, we return the user object.
    return Promise.resolve(user);
  } else {
    console.log("Login failed: Invalid credentials");
    return Promise.resolve(null);
  }
};

/**
 * Simulates a sign-up function.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves to the new user object.
 */
export const signUp = async (email, password) => {
    console.log(`Attempting to sign up with email: ${email}`);
    const newUser = {
        id: `user${Date.now()}`,
        email,
        password,
        role: null, // Role is null until the user selects one.
    };
    // In a real app, you would add this user to the database.
    users.push(newUser);
    console.log("Sign up successful:", newUser);
    return Promise.resolve(newUser);
};


/**
 * Simulates setting a user's role.
 * @param userId - The ID of the user.
 * @param role - The role to set (e.g., 'farmer', 'consumer').
 * @returns A promise that resolves to the updated user object.
 */
export const setUserRole = async (userId, role) => {
  console.log(`Setting role for user ${userId} to ${role}`);
  const user = users.find((u) => u.id === userId);
  if (user) {
    user.role = role;
    console.log("Role updated successfully:", user);
    return Promise.resolve(user);
  }
  return Promise.resolve(null);
};
