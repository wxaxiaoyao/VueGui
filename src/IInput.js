import { IElement } from "./IElement.js";
import { ITextCharacter } from "./IText.js";

const INSERT_ACTION = Symbol("insert");
const DELETE_ACTION = Symbol("delete");
const RETURN_CHARACTER = "\n".charCodeAt(0);

export class IInput extends IElement {
    constructor() {
        super();
        this.SetTagName("IInput");
        this.SetStyleWidth(this.GetThemeInlineWidth());
        this.SetStyleHeight(this.GetThemeInlineHeight());
        this.SetPadding(this.GetThemePaddingTopBottom(), this.GetThemePaddingLeftRight());
        this.SetBorder(this.GetThemeBorderWidth(), this.GetThemeBorderStyle(), this.GetThemeBorderColor());
        this.SetBackgroundColor(this.GetThemeBackgroundColor());

        this.m_cursor_index = 0; // 光标索引
        this.m_cursor_textline = undefined; // 光标所在行
        this.m_text = ""; // 文本
        this.m_characters = []; // 字符列表

        this.SetAttributeSetterGetter("value", (value) => { this.SetValue(value); });
    }

    SetValue(value) {
        const text = this.GetSupportText(value);
        if (this.m_text === text) return;
        this.m_text = text;
        this.m_characters = this.GetCharactersByText(text);
        this.MarkLayoutChanged();
        this.Refresh();
    }

    UpdateLayout() {
        this.m_childrens = [];
        super.UpdateLayout();

        const textlines = [];
        const font_size = this.GetFontSize();
        const line_height = this.GetLineHeight();
        const font_family = this.GetFontFamily();
        const offset_x = this.GetLeftPaddingBorderSize();
        const offset_y = this.GetTopPaddingBorderSize();
        const characters = this.m_characters;
        const characters_size = this.m_characters.length;
        const cursor_index = this.m_cursor_index;
        let cursor_textline = undefined;
        let character_index = 0;
        let character_size = 0;
        let textline_width = 0;
        let textline_height = 0;
        let max_textline_width = 0;
        let textline = {};
        let character_widths = [];
        for (let i = 0; i < characters_size; i++) {
            const character = characters[i];
            character.SetFontFamily(font_family);
            character.SetFontSize(font_size);
            character.SetLineHeight(line_height);
            character.UpdateLayout();
            character.SetLocalX(offset_x + textline_width);
            character.SetLocalY(offset_y + textline_height);
            character_size = character_size + 1;
            textline_width = textline_width + character.GetLocalWidth();
            character_widths.push(textline_width);
            max_textline_width = max_textline_width > textline_width ? max_textline_width : textline_width;
            if (character.GetCharacter() === RETURN_CHARACTER) {
                textline.m_line_index = textlines.length; // 行索引
                textline.m_character_index = character_index; // 行字符索引
                textline.m_character_size = character_size; // 行字符数量
                textline.m_character_widths = character_widths;// 行字符宽度
                textlines.push(textline);  // 追加行
                textline_height = textline_height + font_size * line_height;
                cursor_textline = (character_index <= cursor_index && cursor_index < (character_index + character_size)) ? textline : cursor_textline;
                textline = {};
                character_widths = [];
                character_index = character_index + character_size;
                character_size = 0;
                textline_width = 0;
            }
        }
        textline.m_line_index = textlines.length
        textline.m_character_index = character_index;
        textline.m_character_size = character_size;
        textline.m_character_widths = character_widths;
        textlines.push(textline);
        textline_height = textline_height + font_size * line_height;
        cursor_textline = cursor_textline ? cursor_textline : textline;

        this.m_cursor_textline = cursor_textline;

        this.SetLocalContentWidth(max_textline_width);
        this.SetLocalContentHeight(textline_height);
        this.m_childrens = this.m_characters;
    }

    OnFocus() {
        console.log("OnFocus");
        const window = this.GetWindow();
        window.StartTextInput();
    }

    OnBlur() {
        console.log("OnBlur");
        const window = this.GetWindow();
        window.StopTextInput();
    }

    OnTextInput(text) {
        console.log("OnTextInput", text);
        this.Insert(text);
    }

    GetSupportText(text) {
        return text;
    }

    GetCharactersByText(text) {
        const characters = [];
        const window = this.GetWindow();
        const root = window.GetRoot();
        const parent = this;
        for (let i = 0; i < text.length; i++) {
            const character = new ITextCharacter();
            character.SetCharacter(text[i]);
            character.SetWindow(window);
            character.SetRoot(root);
            character.SetParent(parent);
            character.SetSupportStyle(false);
            character.SetLayoutChanged(true);
            characters.push(character);
        }
        return characters;
    }

    Insert(text) {
        const insert_text = this.GetSupportText(text);
        if (insert_text.length === 0 || text.length === 0) return;
        const insert_characters = this.GetCharactersByText(insert_text);
        this.m_text = this.m_text.slice(0, this.m_cursor_index) + insert_text + this.m_text.slice(this.m_cursor_index);
        this.m_characters = this.m_characters.slice(0, this.m_cursor_index).concat(insert_characters).concat(this.m_characters.slice(this.m_cursor_index));
        this.m_cursor_index += insert_text.length;

        this.OnChange();
    }

    OnChange() {
        this.SetLayoutChanged(true);
        this.Refresh();
    }
}


export class Input extends IInput {
    constructor() {
        super();
        this.SetTagName("Input");
    }
}
