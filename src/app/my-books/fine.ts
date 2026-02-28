import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export class Fine {
  private static baseUrl = 'http://localhost:3001/api/fines';

  static getMyFines(http: HttpClient, userId: number): Observable<any> {
    return http.get(`${this.baseUrl}/user/${userId}`);
  }

  static payFine(http: HttpClient, issueId: number): Observable<any> {
    return http.post(`${this.baseUrl}/${issueId}/pay`, {});
  }

  static getStatusClass(item: any): string {
    if (item.status === 'returned') return 'success-badge';
    if (item.status === 'overdue') return 'error-badge';
    return 'warning-badge';
  }
}