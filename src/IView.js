import { IElement } from "./IElement.js";

export class IView extends IElement {
    constructor() {
        super();
        this.SetTagName("IView");
    }
}

export class View extends IView { 
    constructor() {
        super();
        this.SetTagName("View");
    }
}
