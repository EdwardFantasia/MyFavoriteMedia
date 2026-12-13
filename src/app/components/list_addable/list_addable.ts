import { Component, inject, Input, signal, input, linkedSignal, output, OnChanges, SimpleChanges, effect } from "@angular/core";
import { Searchables } from "../../injectables/globals_injectable";
import { Darkenable } from "../../directives/darkenable";
//import { GlobalsInjectable } from "../../injectables/globals_injectable";
@Component({
    imports: [Darkenable],
    selector: 'ListAddable',
    template: `
        <div (click) = "this.onClick($event)" darkenable [darkenTarget] = "'darkenTarget'" [darkLevel] = "darkLevel()" id = "addableContainer" (mouseenter) = "onEnter($event)" (mouseleave) = "onLeave($event)" class = "clickable">
            <img id = "darkenTarget" [src] = "img()">
            <p [style.display] = "displayText() ? 'block' : 'none'">Add to List</p>
        </div>
    `,
    styleUrl: 'list_addable.css'
})

export class ListAddable implements OnChanges{
    darkLevel = input.required<string>()
    img = input.required<string | null>()
    displayText = signal<boolean>(false)
    
    constructor(){
    
    }

    onEnter(event: Event){
        console.log("listaddable: mouse enter")
        console.log("event: ", event)
        this.displayText.set(true)

    }

    onLeave(event: Event){
        console.log("listaddable: mouse leave")
        console.log("event: ", event)
        this.displayText.set(false)
    }

    onClick(event: Event){
        console.log("list addable click event: ", event)

    }

    ngOnChanges(changes: SimpleChanges): void {
        
    }
}