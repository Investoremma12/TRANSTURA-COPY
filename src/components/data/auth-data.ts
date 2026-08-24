export type UserAccount = {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	password: string;
};

const STORAGE_KEY = 'transtura_user';
const LOGIN_KEY = 'transtura_logged_in';

/* ========================================================= */
/* SAVE ACCOUNT */
/* ========================================================= */

export function saveUserAccount(user: UserAccount): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

/* ========================================================= */
/* GET ACCOUNT */
/* ========================================================= */

export function getUserAccount(): UserAccount | null {
	const savedUser = localStorage.getItem(STORAGE_KEY);

	if (!savedUser) {
		return null;
	}

	try {
		return JSON.parse(savedUser) as UserAccount;
	} catch {
		return null;
	}
}

/* ========================================================= */
/* CHECK IDENTIFIER */
/* ========================================================= */

export function validateIdentifier(identifier: string): boolean {
	const savedUser = getUserAccount();

	if (!savedUser) {
		return false;
	}

	const normalizedIdentifier = identifier.trim().toLowerCase();

	const emailMatches =
		savedUser.email.trim().toLowerCase() === normalizedIdentifier;

	const phoneMatches =
		savedUser.phone.trim().toLowerCase() === normalizedIdentifier;

	return emailMatches || phoneMatches;
}

/* ========================================================= */
/* CHECK PASSWORD */
/* ========================================================= */

export function validatePassword(password: string): boolean {
	const savedUser = getUserAccount();

	if (!savedUser) {
		return false;
	}

	return savedUser.password === password;
}

/* ========================================================= */
/* VALIDATE COMPLETE LOGIN */
/* ========================================================= */

export function validateLogin(identifier: string, password: string): boolean {
	return validateIdentifier(identifier) && validatePassword(password);
}

/* ========================================================= */
/* SET LOGGED IN */
/* ========================================================= */

export function setLoggedIn(): void {
	localStorage.setItem(LOGIN_KEY, 'true');
}

/* ========================================================= */
/* CHECK LOGGED IN */
/* ========================================================= */

export function isLoggedIn(): boolean {
	return localStorage.getItem(LOGIN_KEY) === 'true';
}

/* ========================================================= */
/* LOG OUT */
/* ========================================================= */

export function logoutUser(): void {
	localStorage.removeItem(LOGIN_KEY);
}

/* ========================================================= */
/* DELETE ACCOUNT */
/* ========================================================= */

export function deleteUserAccount(): void {
	localStorage.removeItem(STORAGE_KEY);
	localStorage.removeItem(LOGIN_KEY);
}
