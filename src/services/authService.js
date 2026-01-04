// Placeholder for Auth Service
// In the future, this will use supabase.auth

export const signUp = async (email, password) => {
    console.log("Signing up with:", email, password);
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ user: { email }, error: null });
        }, 1000);
    });
};

export const signIn = async (email, password) => {
    console.log("Signing in with:", email, password);
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ user: { email }, error: null });
        }, 1000);
    });
};

export const signOut = async () => {
    console.log("Signing out");
    return Promise.resolve({ error: null });
};
