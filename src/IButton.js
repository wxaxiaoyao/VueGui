import { IText } from "./IText.js";

export class IButton extends IText {
    constructor() {
        super();
        this.SetTagName("IButton");
        this.SetStyleWidth(120);
        this.SetStyleJustifyContent("center");
        this.SetBorder(1, "solid", "black");
    }

    OnMouseDown(e) {
        super.OnMouseDown(e);
        console.log('====')
    }

    OnMouseUp(e) {
        super.OnMouseUp(e);
    }
}

export class Button extends IButton {
    constructor() {
        super();
        this.SetTagName("Button");
    }
}