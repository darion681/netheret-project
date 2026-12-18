import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const usersCsvPath = path.join(dataDir, 'users.csv');

const USER_HEADERS = ['user_id', 'email', 'password', 'role'].join(',');

export interface AuthUser {
  userId: string;
  email: string;
  role: string;
}

export interface VerifyCredentialsResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

function ensureDataDirectory() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function getHeaderIndexes(headerLine: string) {
  const headers = headerLine.split(',').map((h) => h.trim());
  return {
    user_id: headers.indexOf('user_id'),
    email: headers.indexOf('email'),
    password: headers.indexOf('password'),
    role: headers.indexOf('role'),
  };
}

function initCsvFiles() {
  ensureDataDirectory();

  if (!fs.existsSync(usersCsvPath)) {
    fs.writeFileSync(usersCsvPath, `${USER_HEADERS}\n`, 'utf8');
  }
}

export function verifyUserCredentials(
  email: string,
  password: string
): VerifyCredentialsResult {
  try {
    initCsvFiles();

    const normalizedEmail = email.trim().toLowerCase();
    const fileContent = fs.readFileSync(usersCsvPath, 'utf8');
    const lines = fileContent
      .split(/\r?\n/)
      .filter((line) => line.trim() !== '');

    if (lines.length < 2) {
      return { success: false, error: 'Account does not exist.' };
    }

    const idx = getHeaderIndexes(lines[0]);

    if (
      idx.user_id === -1 ||
      idx.email === -1 ||
      idx.password === -1 ||
      idx.role === -1
    ) {
      return { success: false, error: 'Invalid CSV header format.' };
    }

    const userRow = lines.slice(1).find((line) => {
      const columns = line.split(',').map((col) => col.trim());
      return columns[idx.email]?.toLowerCase() === normalizedEmail;
    });

    if (!userRow) {
      return { success: false, error: 'Account does not exist.' };
    }

    const cols = userRow.split(',').map((col) => col.trim());
    const storedPassword = cols[idx.password];

    if (storedPassword !== password) {
      return { success: false, error: 'Invalid email or password.' };
    }

    return {
      success: true,
      user: {
        userId: cols[idx.user_id],
        email: cols[idx.email],
        role: cols[idx.role],
      },
    };
  } catch (err) {
    console.error('CSV Read Error:', err);
    return { success: false, error: 'Server error verifying credentials.' };
  }
}