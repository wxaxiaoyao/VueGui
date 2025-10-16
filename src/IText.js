import { IElement } from "./IElement.js";
import { Character } from "./ICharacter.js";

export class IText extends IElement {
    constructor() {
        super();
        this.SetTagName("IText");
        this.SetFontSize(16);
        this.SetFontFamily("Arial");
        this.SetLineHeight(1.5);
        this.m_wrap = false; // 是否自动换行

        this.SetAttributeSetterGetter("value", (value) => { this.SetText(value); });
        this.SetAttributeSetterGetter("wrap", (value) => { this.SetWrap(this.GetAttributeBooleanValue(value)); });
        // this.SetAttributeSetterGetter("font-size", (value) => { this.SetFontSize(this.GetAttributeNumberValue(value)); });
        // this.SetAttributeSetterGetter("font-family", (value) => { this.SetFontFamily(value); });
        // this.SetAttributeSetterGetter("line-height", (value) => { this.SetLineHeight(this.GetAttributeNumberValue(value)); });
    }

    SetWrap(wrap) {
        if (this.m_wrap === wrap) {
            return;
        }
        this.m_wrap = wrap;
        this.SetLayoutChanged(true);
    }

    SetText(text) {
        if (this.m_text === text) {
            return;
        }
        const childrens = [];
        for (let i = 0; i < text.length; i++) {
            const character = new Character();
            character.SetCharacter(text[i]);
            character.SetParent(this);
            character.SetWindow(this.GetWindow());
            character.SetRoot(this.GetRoot());
            character.SetSupportStyle(false);
            childrens.push(character);
        }
        this.m_childrens = childrens;
        this.m_text = text;
        this.SetLayoutChanged(true);
    }

    ApplyLayoutStyle() {
        super.ApplyLayoutStyle();
        
        // 强制使用弹性布局
        this.SetStyleItem("display", "flex");
        this.SetStyleItem("flex-direction", "row");
        this.SetStyleItem("flex-wrap", this.m_wrap ? "wrap" : "nowrap");
        this.SetStyleItem("justify-content", "flex-start");
        this.SetStyleItem("align-items", "center");
        this.SetStyleDisplay("flex");

        // 设置字符字体信息
        const font_color = this.GetFontColor();
        const font_size = this.GetFontSize();
        const font_family = this.GetFontFamily();
        const line_height = this.GetLineHeight();
        const childrens = this.GetChildrens();
        for (let i = 0; i < childrens.length; i++) {
            const children = childrens[i];
            children.SetFontColor(font_color);
            children.SetFontSize(font_size);
            children.SetFontFamily(font_family);
            children.SetLineHeight(line_height);
        }
    }
}

export class Text extends IText {
    constructor() {
        super();
        this.SetTagName("Text");
    }
}