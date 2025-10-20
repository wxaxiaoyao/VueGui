import { IFlexLayoutElement } from "./IElement.js";
import { Character } from "./ICharacter.js";

// 文本元素
// 1 继承弹性布局元素， 实现文本布局
// 2 将文本转换成字符子元素， 实现文本显示
export class IText extends IFlexLayoutElement {
    constructor() {
        super();
        this.SetTagName("IText");
        this.SetFontSize(this.GetThemeFontSize());
        this.SetLineHeight(this.GetThemeLineHeight());
        this.SetFontFamily(this.GetThemeFontFamily());
        this.SetFontColor(this.GetThemeFontColor());

        this.SetAttributeSetterGetter("value", (value) => { this.SetText(value); });
        this.SetAttributeSetterGetter("align", (value) => { this.SetStyleJustifyContent(value); })
        this.SetAttributeSetterGetter("font-size", (value) => { this.SetFontSize(this.GetAttributeNumberValue(value)); });
        this.SetAttributeSetterGetter("font-family", (value) => { this.SetFontFamily(this.GetAttributeStringValue(value)); });
        this.SetAttributeSetterGetter("line-height", (value) => { this.SetLineHeight(this.GetAttributeNumberValue(value)); });

        this.SetAttributeSetterGetter("type", (value) => {
            if (value == "primary") {
                this.SetFontColor(this.GetThemePrimaryColor());
            }
            else if (value == "success") {
                this.SetFontColor(this.GetThemeSuccessColor());
            }
            else if (value == "warning") {
                this.SetFontColor(this.GetThemeWarningColor());
            }
            else if (value == "danger") {
                this.SetFontColor(this.GetThemeDangerColor());
            }
            else if (value == "info") {
                this.SetFontColor(this.GetThemeInfoColor());
            }
            else {
                this.SetFontColor(this.GetThemePrimaryTextColor());
            }
        });

        this.SetAttributeSetterGetter("size", (value) => {
            if (value == "large") {
                this.SetFontSize(this.GetThemeLargeFontSize());
            }
            else if (value == "small") {
                this.SetFontSize(this.GetThemeSmallFontSize());
            }
            else {
                this.SetFontSize(this.GetThemeFontSize());
            }
        });
    }

    SetFontSize(font_size) {
        if (this.m_font_size === font_size) {
            return;
        }
        this.m_font_size = font_size;
        this.MarkLayoutChanged();
    }

    SetFontFamily(font_family) {
        if (this.m_font_family === font_family) {
            return;
        }
        this.m_font_family = font_family;
        this.MarkLayoutChanged();
    }

    SetLineHeight(line_height) {
        if (this.m_line_height === line_height) {
            return;
        }
        this.m_line_height = line_height;
        this.MarkLayoutChanged();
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
            character.SetOnMouseDownCallBack(this.OnMouseDown.bind(this));
            character.SetOnMouseMoveCallBack(this.OnMouseMove.bind(this));
            character.SetOnMouseUpCallBack(this.OnMouseUp.bind(this));
            character.SetOnClickCallBack(this.OnClick.bind(this));
            character.SetOnContextMenuCallBack(this.OnContextMenu.bind(this));
            childrens.push(character);
        }
        this.m_childrens = childrens;
        this.m_text = text;
        this.MarkLayoutChanged();
        this.Refresh();
    }

    ApplyLayoutStyle() {
        super.ApplyLayoutStyle();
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

    OnMouseDown(event) { }

    OnMouseMove(event) { }

    OnMouseUp(event) { }

    OnClick(event) { }

    OnContextMenu(event) { }
}

export class Text extends IText {
    constructor() {
        super();
        this.SetTagName("Text");
    }
}