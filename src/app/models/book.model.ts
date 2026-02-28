export interface BookModel {
    id: number;
    userId: number;
    title: string;
    body: string;
    isbn: string;
    category: string;
    publishedYear: number;   // In JSON: 1925
    totalCopies: number;     // Fixed spelling
    availableCopies: number;
    issuedCopies: number;
    coverImage: string;
    addedBy: string;
    addedDate: string;
}

export interface BookResponse {
    books: BookModel[];
    nextId: number;
}