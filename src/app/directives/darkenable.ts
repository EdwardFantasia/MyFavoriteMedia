import { Directive, ElementRef, inject, input, Input } from '@angular/core'

@Directive({
    selector: '[darkenable]',
    host: {
        '(mouseenter)': 'onMouseEnter()',
        '(mouseleave)': 'onMouseLeave()'
    }
})
export class Darkenable{
    protected element = inject(ElementRef)
    public darkLevel = input.required<string>()
    public darkenTarget = input<string | undefined>();
    protected darkenElements: HTMLElement[] = []

    private setDarkenElements(){
        console.log("type: ", typeof this.element.nativeElement.children)
        this.darkenElements = Array.from(this.element.nativeElement.children)
            .filter((child): child is HTMLElement => {
                console.log("child: ", child)
                    return child instanceof HTMLElement && (child.id === this.darkenTarget() || child.classList.contains(this.darkenTarget()!))
                }
            )
    }

    onMouseEnter(){
        if(this.darkLevel()){
            console.log("children: ", this.element.nativeElement.children)
            console.log("darken target: ", this.darkenTarget())
            if(this.darkenTarget()){
                if(this.darkenElements.length == 0){
                    this.setDarkenElements()
                }
                console.log("darken elements: ", this.darkenElements)
                this.darkenElements.forEach((el: HTMLElement) => {
                    el.classList.add("darken", this.darkLevel())
                })
            }
            else{
                this.element.nativeElement.classList.add("darken", this.darkLevel())
            }
        }
    }

    onMouseLeave(){
        if(this.darkLevel()){
            if(this.darkenTarget()){
                if(this.darkenElements.length == 0){
                    this.setDarkenElements()
                }
                console.log("darken elements: ", this.darkenElements)
                this.darkenElements.forEach((el: HTMLElement) => {
                    el.classList.remove("darken", this.darkLevel())
                })
            }
            else{
                this.element.nativeElement.classList.remove("darken", this.darkLevel())
            }
        }
    }
}