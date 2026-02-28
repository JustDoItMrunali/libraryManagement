export interface IssueModel {
    id: number;
    bookId: number;
    userId: number;
    issueDate: string | Date;
    dueDate: string | Date;
    returnDate?: string | Date | null;
    status: 'active' | 'returned' | 'overdue';
    fineAmount: number;
    finePaid: boolean;

    // Enriched User Data from your Node.js backend
    user?: {
        id: number;
        username: string;
        fullName: string;
    };
}