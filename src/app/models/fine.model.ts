export interface FineItem {
    issueId: number;
    bookId: number;
    book: { title: string; author: string };
    dueDate: string;
    returnDate?: string;
    daysOverdue: number;
    fine: number;
    finePaid: boolean;
    status: string;
}