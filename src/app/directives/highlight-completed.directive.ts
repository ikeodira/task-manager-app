import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
    selector: '[appHighlightCompleted]',
    standalone: true
})
export class HighlightCompletedDirective implements OnChanges {
    @Input('appHighlightCompleted') isCompleted: boolean = false;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['isCompleted']) {
            this.updateStyle();
        }
    }

    private updateStyle(): void {
        if (this.isCompleted) {
            this.renderer.setStyle(this.el.nativeElement, 'text-decoration', 'line-through');
            this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.6');
            this.renderer.setStyle(this.el.nativeElement, 'color', '#888');
        } else {
            this.renderer.removeStyle(this.el.nativeElement, 'text-decoration');
            this.renderer.removeStyle(this.el.nativeElement, 'opacity');
            this.renderer.removeStyle(this.el.nativeElement, 'color');
        }
    }
}
