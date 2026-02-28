export default interface User {
    id?: string;
    username: string;
    role: 'user' | 'librarian';
    email: string;
}