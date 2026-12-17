
export interface LoginData {
    username: string;
    password: string;
    expectedResult: 'success' | 'failure';
    expectedMessage?: string;
}
