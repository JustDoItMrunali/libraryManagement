import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: 'daysUntil', standalone: true })

export class DaysUntil implements PipeTransform {
    transform(dueDate: string | Date): string {
        const diffDate = new Date(dueDate).getTime() - new Date().getTime();
        const days = Math.ceil(diffDate / (1000 * 60 * 60 * 24));
        return days < 0 ? `${Math.abs(days)}d Overdue` : `${days}d left`;
    }
}