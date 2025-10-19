
export const IEventTypeNone = Symbol("none");
export const IEventTypeMouseDown = Symbol("mousedown");
export const IEventTypeMouseMove = Symbol("mousemove");
export const IEventTypeMouseUp = Symbol("mouseup");
export const IEventTypeMouseWheel = Symbol("mousewheel");
export const IEventTypeClick = Symbol("click");
export const IEventTypeContextMenu = Symbol("contextmenu");
export const IEventTypeKeyDown = Symbol("keydown");
export const IEventTypeKeyUp = Symbol("keyup");
export const IEventTypeTextInput = Symbol("textinput");

export const MOUSE_BUTTON_NONE = Symbol("none");
export const MOUSE_BUTTON_LEFT = Symbol("left");
export const MOUSE_BUTTON_RIGHT = Symbol("right");
export const MOUSE_BUTTON_MIDDLE = Symbol("middle");

export const MOUSE_BUTTON = {
    LEFT: MOUSE_BUTTON_LEFT,
    RIGHT: MOUSE_BUTTON_RIGHT,
    MIDDLE: MOUSE_BUTTON_MIDDLE,
    NONE: MOUSE_BUTTON_NONE
}
// 事件: 是指用户与界面交互时触发的动作, 如鼠标点击， 键盘输入等。
// 流程： 用户操作 -> 获取事件元素链 -> 事件对象创建 -> 事件分发(捕获与冒泡) -> 事件处理函数执行
export class IEvent {
    constructor() {
        this.m_type = IEventTypeNone;
        this.m_name = "none";
        this.m_timestamp = 0;
        this.m_stop_propagation = false; // 停止传播 中断事件后续处理
        this.m_prevent_default = false;  // 阻止默认行为
        this.m_stop_capture = false;     // 停止捕获
        this.m_stop_bubble = false;      // 停止冒泡
        this.m_target_element = null;    // 目标事件元素
        this.m_event_elements = [];      // 事件元素链
    }
    SetType(type) { this.m_type = type; }
    GetType() { return this.m_type; }
    SetName(name) { this.m_name = name; }
    GetName() { return this.m_name; }
    SetTimeStamp(timestamp) { this.m_timestamp = timestamp; }
    GetTimeStamp() { return this.m_timestamp; }
    IsMouseEvent() { return this.m_type === IEventTypeMouseDown || this.m_type === IEventTypeMouseMove || this.m_type === IEventTypeMouseUp || this.m_type === IEventTypeMouseWheel; }
    IsMouseDownEvent() { return this.m_type === IEventTypeMouseDown; }
    IsMouseMoveEvent() { return this.m_type === IEventTypeMouseMove; }
    IsMouseUpEvent() { return this.m_type === IEventTypeMouseUp; }
    IsMouseWheelEvent() { return this.m_type === IEventTypeMouseWheel; }
    IsKeyEvent() { return this.m_type === IEventTypeKeyDown || this.m_type === IEventTypeKeyUp; }
    IsKeyDownEvent() { return this.m_type === IEventTypeKeyDown; }
    IsKeyUpEvent() { return this.m_type === IEventTypeKeyUp; }
    IsTextInputEvent() { return this.m_type === IEventTypeTextInput; }

    // 停止捕获
    IsStopCapture() { return this.m_stop_capture; }
    StopCapture() { this.m_stop_capture = true; }
    EnableCapture() { this.m_stop_capture = false; }
    // 停止冒泡
    IsStopBubble() { return this.m_stop_bubble; }
    StopBubble() { this.m_stop_bubble = true; }
    EnableBubble() { this.m_stop_bubble = false; }
    // 停止传播
    IsStopPropagation() { return this.m_stop_propagation; }
    StopPropagation() { this.m_stop_propagation = true; }
    EnablePropagation() { this.m_stop_propagation = false; }
    // 阻止默认行为
    IsPreventDefault() { return this.m_prevent_default; }
    PreventDefault() { this.m_prevent_default = true; }
    EnableDefault() { this.m_prevent_default = false; }
    // 设置目标事件元素
    SetTargetElement(element) { this.m_target_element = element; }
    GetTargetElement() { return this.m_target_element; }
    PushEventElement(element) { this.m_event_elements.push(element); }  
    SetEventElements(event_elements) { this.m_event_elements = event_elements; }
    GetEventElements() { return this.m_event_elements; }
}

export class IEventMouse extends IEvent {
    constructor() {
        super();
        this.m_x = 0;
        this.m_y = 0;
        this.m_button = MOUSE_BUTTON_NONE;
        this.m_left_button_pressed = false;
        this.m_right_button_pressed = false;
        this.m_dragging = false;
        this.m_mouse_down_x = 0;
        this.m_mouse_down_y = 0;
        this.m_mouse_down_timestamp = 0;
    }

    SetXY(x, y) {
        this.m_x = x;
        this.m_y = y;
    }
    SetMouseDownXY(x, y) {
        this.m_mouse_down_x = x;
        this.m_mouse_down_y = y;
    }
    GetX() { return this.m_x; }
    GetY() { return this.m_y; }
    GetButton() { return this.m_button; }
    SetButton(button) { this.m_button = button; }
    IsLeftButton() { return this.m_button == MOUSE_BUTTON_LEFT; }
    IsRightButton() { return this.m_button == MOUSE_BUTTON_RIGHT; }
    IsLeftButtonPressed() { return this.m_left_button_pressed; }
    SetLeftButtonPressed(pressed) { this.m_left_button_pressed = pressed; }
    IsRightButtonPressed() { return this.m_right_button_pressed; }
    SetRightButtonPressed(pressed) { this.m_right_button_pressed = pressed; }
    IsDragging() { return this.m_dragging; }
    SetDragging(dragging) { this.m_dragging = dragging; }
    GetMouseDownX() { return this.m_mouse_down_x; }
    GetMouseDownY() { return this.m_mouse_down_y; }
    SetMouseDownTimeStamp(timestamp) { this.m_mouse_down_timestamp = timestamp; }
    GetMouseDownTimeStamp() { return this.m_mouse_down_timestamp; }
}

export class IEventMouseDown extends IEventMouse {
    constructor() {
        super();
        this.SetType(IEventTypeMouseDown);
        this.SetName("mousedown");
    }
}

export class IEventMouseMove extends IEventMouse {
    constructor() {
        super();
        this.SetType(IEventTypeMouseMove);
        this.SetName("mousemove");
    }
}

export class IEventMouseUp extends IEventMouse {
    constructor() {
        super();
        this.SetType(IEventTypeMouseUp);
        this.SetName("mouseup");
    }
}

export class IEventMouseWheel extends IEventMouse {
    constructor() {
        super();
        this.m_delta = 0;
        this.SetType(IEventTypeMouseWheel);
        this.SetName("mousewheel");
    }
    SetDelta(delta) { this.m_delta = delta; }
    GetDelta() { return this.m_delta; }
}

export class IEventClick extends IEventMouse {
    constructor() {
        super();
        this.SetType(IEventTypeClick);
        this.SetName("click");
    }
}

export class IEventContextMenu extends IEventMouse {
    constructor() {
        super();
        this.SetType(IEventTypeContextMenu);
        this.SetName("contextmenu");
    }
}

export const KEYCODE_UNKNOWN = -1;
export const KEYCODE_0 = 0;
export const KEYCODE_1 = 1;
export const KEYCODE_2 = 2;
export const KEYCODE_3 = 3;
export const KEYCODE_4 = 4;
export const KEYCODE_5 = 5;
export const KEYCODE_6 = 6;
export const KEYCODE_7 = 7;
export const KEYCODE_8 = 8;
export const KEYCODE_9 = 9;
export const KEYCODE_NUMPAD0 = 10;
export const KEYCODE_NUMPAD1 = 11;
export const KEYCODE_NUMPAD2 = 12;
export const KEYCODE_NUMPAD3 = 13;
export const KEYCODE_NUMPAD4 = 14;
export const KEYCODE_NUMPAD5 = 15;
export const KEYCODE_NUMPAD6 = 16;
export const KEYCODE_NUMPAD7 = 17;
export const KEYCODE_NUMPAD8 = 18;
export const KEYCODE_NUMPAD9 = 19;
export const KEYCODE_A = 65;
export const KEYCODE_B = 66;
export const KEYCODE_C = 67;
export const KEYCODE_D = 68;
export const KEYCODE_E = 69;
export const KEYCODE_F = 70;
export const KEYCODE_G = 71;
export const KEYCODE_H = 72;
export const KEYCODE_I = 73;
export const KEYCODE_J = 74;
export const KEYCODE_K = 75;
export const KEYCODE_L = 76;
export const KEYCODE_M = 77;
export const KEYCODE_N = 78;
export const KEYCODE_O = 79;
export const KEYCODE_P = 80;
export const KEYCODE_Q = 81;
export const KEYCODE_R = 82;
export const KEYCODE_S = 83;
export const KEYCODE_T = 84;
export const KEYCODE_U = 85;
export const KEYCODE_V = 86;
export const KEYCODE_W = 87;
export const KEYCODE_X = 88;
export const KEYCODE_Y = 89;
export const KEYCODE_Z = 90;
export const KEYCODE_F1 = 101;
export const KEYCODE_F2 = 102;
export const KEYCODE_F3 = 103;
export const KEYCODE_F4 = 104;
export const KEYCODE_F5 = 105;
export const KEYCODE_F6 = 106;
export const KEYCODE_F7 = 107;
export const KEYCODE_F8 = 108;
export const KEYCODE_F9 = 109;
export const KEYCODE_F10 = 110;
export const KEYCODE_F11 = 111;
export const KEYCODE_F12 = 112;
export const KEYCODE_RIGHT = 120;
export const KEYCODE_LEFT = 121;
export const KEYCODE_DOWN = 122;
export const KEYCODE_UP = 123;
export const KEYCODE_LCONTROL = 124;
export const KEYCODE_RCONTROL = 125;
export const KEYCODE_LALT = 126;
export const KEYCODE_RALT = 127;
export const KEYCODE_LSHIFT = 128;
export const KEYCODE_RSHIFT = 129;
export const KEYCODE_LGUI = 130;
export const KEYCODE_RGUI = 131;
export const KEYCODE_INSERT = 132;
export const KEYCODE_HOME = 133;
export const KEYCODE_DELETE = 134;
export const KEYCODE_END = 135;
export const KEYCODE_PAGEUP = 136;
export const KEYCODE_PAGEDOWN = 137;
export const KEYCODE_CAPSLOCK = 138;
export const KEYCODE_PAUSE = 139;
export const KEYCODE_SPACE = 140;
export const KEYCODE_RETURN = 141;
export const KEYCODE_ESCAPE = 142;
export const KEYCODE_BACKSPACE = 143;
export const KEYCODE_TAB = 144;
export const KEYCODE_EXCLAIM = 145; // '!'
export const KEYCODE_DBLAPOSTROPHE = 146; // '"'
export const KEYCODE_HASH = 147; // '#'
export const KEYCODE_PERCENT = 148; // '%',
export const KEYCODE_DOLLAR = 149; // '$'
export const KEYCODE_AMPERSAND = 150; // '&',
export const KEYCODE_APOSTROPHE = 151; // '\''
export const KEYCODE_LEFTPAREN = 152; // '(',
export const KEYCODE_RIGHTPAREN = 153; // ')',
export const KEYCODE_ASTERISK = 154; // '*',
export const KEYCODE_PLUS = 155; // '+'
export const KEYCODE_COMMA = 156; // ','
export const KEYCODE_MINUS = 157; // '-'
export const KEYCODE_PERIOD = 158; // '.'
export const KEYCODE_SLASH = 159; // '/'
export const KEYCODE_UNDERSCORE = 160; // '_',
export const KEYCODE_QUESTION = 161; // '?',
export const KEYCODE_LESS = 162; // '<'
export const KEYCODE_GREATER = 163; // '>',
export const KEYCODE_COLON = 164; // ':'
export const KEYCODE_CARET = 165; // '^',
export const KEYCODE_AT = 166; // '@'
export const KEYCODE_SEMICOLON = 167; // ';'
export const KEYCODE_RIGHTBRACKET = 168; // ']'
export const KEYCODE_LEFTBRACKET = 169; // '['
export const KEYCODE_BACKSLASH = 170; // '\\'
export const KEYCODE_NUMPAD_PLUS = 180; // '+'
export const KEYCODE_NUMPAD_MINUS = 181; // '-'
export const KEYCODE_NUMPAD_MULTIPLY = 182; // '*'
export const KEYCODE_NUMPAD_DIVIDE = 183; // '/'
export const KEYCODE_NUMPAD_PERIOD = 184; // '.'
export const KEYCODE_NUMPAD_ENTER = 185; // '\n'
export const KEYCODE_GRAVE = 186; // '`'
export const KEYCODE_EQUALS = 187; // '='

// export const KEYCODE_CAPSLOCK     = 254;
export const KEYCODE_NUMLOCKCLEAR = 255;
export const KEYCODE_MAX_VALUE = 256;

export class IEventKey extends IEvent {
    constructor() {
        super();
        this.m_keycode = 0;
        this.m_ctrl_keydown = false;
        this.m_alt_keydown = false;
        this.m_shift_keydown = false;
    }
    SetKeyCode(keycode) { this.m_keycode = keycode; }
    GetKeyCode() { return this.m_keycode; }
    SetCtrlKeyDown(keydown) { this.m_ctrl_keydown = keydown; }
    IsCtrlKeyDown() { return this.m_ctrl_keydown; }
    SetShiftKeyDown(keydown) { this.m_shift_keydown = keydown; }
    IsShiftKeyDown() { return this.m_shift_keydown; }
    SetAltKeyDown(keydown) { this.m_alt_keydown = keydown; }
    IsAltKeyDown() { return this.m_alt_keydown; }

    IsEnter() { return this.m_keycode == KEYCODE_RETURN || this.m_keycode == KEYCODE_NUMPAD_ENTER; }
    IsDelete() { return this.m_keycode == KEYCODE_DELETE; }
    IsBackSpace() { return this.m_keycode == KEYCODE_BACKSPACE; }
    IsTab() { return this.m_keycode == KEYCODE_TAB; }
    IsLeft() { return this.m_keycode == KEYCODE_LEFT; }
    IsRight() { return this.m_keycode == KEYCODE_RIGHT; }
    IsUp() { return this.m_keycode == KEYCODE_UP; }
    IsDown() { return this.m_keycode == KEYCODE_DOWN; }
    IsHome() { return this.m_keycode == KEYCODE_HOME; }
    IsEnd() { return this.m_keycode == KEYCODE_END; }
    IsPageUp() { return this.m_keycode == KEYCODE_PAGEUP; }
    IsPageDown() { return this.m_keycode == KEYCODE_PAGEDOWN; }

    // ctrl + c, v, x, z, y, a
    IsCtrlC() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_C; }
    IsCtrlV() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_V; }
    IsCtrlX() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_X; }
    IsCtrlZ() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_Z; }
    IsCtrlY() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_Y; }
    IsCtrlA() { return this.m_ctrl_keydown && this.m_keycode == KEYCODE_A; }

    // shift + left, right, up, down, home, end, pageup, pagedown
    IsShiftLeft() { return this.m_shift_keydown && this.m_keycode == KEYCODE_LEFT; }
    IsShiftRight() { return this.m_shift_keydown && this.m_keycode == KEYCODE_RIGHT; }
    IsShiftUp() { return this.m_shift_keydown && this.m_keycode == KEYCODE_UP; }
    IsShiftDown() { return this.m_shift_keydown && this.m_keycode == KEYCODE_DOWN; }
    IsShiftHome() { return this.m_shift_keydown && this.m_keycode == KEYCODE_HOME; }
    IsShiftEnd() { return this.m_shift_keydown && this.m_keycode == KEYCODE_END; }
    IsShiftPageUp() { return this.m_shift_keydown && this.m_keycode == KEYCODE_PAGEUP; }
    IsShiftPageDown() { return this.m_shift_keydown && this.m_keycode == KEYCODE_PAGEDOWN; }
}

export class IEventKeyDown extends IEventKey {
    constructor() {
        super();
        this.SetType(IEventTypeKeyDown);
    }
}

export class IEventKeyUp extends IEventKey {
    constructor() {
        super();
        this.SetType(IEventTypeKeyUp);
    }
}