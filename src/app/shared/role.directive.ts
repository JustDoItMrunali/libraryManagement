import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

@Directive({
    selector: '[appRole]',
    standalone: true
})
export class RoleDirective {
    private templateRef = inject(TemplateRef);
    private viewContainer = inject(ViewContainerRef);

    @Input() set appRole(allowedRole: string) {
        // Simulating user retrieval from storage/service
        const userData = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const userRole = userData.role;

        if (userRole === allowedRole) {
            this.viewContainer.createEmbeddedView(this.templateRef);
        } else {
            this.viewContainer.clear();
        }
    }
}