import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: 'overdueStatus', standalone: true })

export class OverdueStatus implements PipeTransform {
    transform(item: any): string {
        return new Date() > new Date(item.dueDate) ? 'Overdue' : item.status;
    }
}
