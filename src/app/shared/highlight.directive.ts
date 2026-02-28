import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appHighlight]',
    standalone: true
})
export class HighlightDirective {
    @Input() appHighlight = 'rgba(93, 64, 55, 0.1)'; // Default brown tint

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    @HostListener('mouseenter') onMouseEnter() {
        this.highlight(this.appHighlight);
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-5px)');
        this.renderer.setStyle(this.el.nativeElement, 'transition', '0.3s ease');
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.highlight(null);
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0)');
    }

    private highlight(color: string | null) {
        this.renderer.setStyle(this.el.nativeElement, 'box-shadow',
            color ? `0 8px 16px ${color}` : 'none');
    }
}