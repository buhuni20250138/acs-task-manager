export interface LoginErrors {
    username?: string;
    password?: string;
}

export function validateLogin(username: string, password: string): LoginErrors {
    const errors: LoginErrors = {};

    if (username.trim() === '') {
        errors.username = 'Username is required';
    } else if (username.trim().length < 3) {
        errors.username = 'Username must be at least 3 characters';
    }

    if (password === '') {
        errors.password = 'Password is required';
    } else if (password.length < 6) {
        errors.password = 'Password must be at least 6 characters';
    }

    return errors;
}
