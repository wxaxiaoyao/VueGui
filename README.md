# VueGui
#### 介绍
VueGui是使用javascript基于vue+canvas开发的跨平台GUI框架。
原生平台去支持： Canvas 相关接口 + js引擎(quickjs)
原生平台一般都会支持Canvas和C++库

### 实现
VueGui是采用vue的开发模式，基于canvas做自渲染跨平台开发框架。
GUI 框架本质就是显示字符和基本图形： 
文件实现的功能：
VueGuiWindow.js 主要用于创建 Vue 的app 实例， 使用了vue的自定义渲染。
IWindow.js 主要基于Canvas实现窗口相关事件功能。 渲染，事件处理
IElement.js 主要实现元素通用的功能， 元素属性，样式，布局，位置，渲染，事件等通用逻辑。
ICharacter.js 继承IElement，实现字符显示, Icon显示
IText.js 继承IElement, 组合排列ICharacter
IButton.js 继承 IText, 实现按钮功能
ICheckBox.js 继承 IText, 实现复选框功能   
IRadio.js 继承 IText, 实现单选框功能
IInput.js 继承 继承IElement, 同 IText 组合ICharacter并提供增改，实现输入框功能

文件之间调用关系：
VueGuiWindow.js 公司销售接受外部需求，调动内部资源进行处理
IWindow.js 公司老板，将销售需要的功能，安排给公司相关人员去实现
IElement.js 公司普工,  负责底层工作 
ICharacter.js 高级普工，会额外技能， 负责字符显示
IText.js 部门主管，负责文本显示， 负责管理和安排各类普工干活， 按字符普工在指定位置显示
IButton.js 部门主管， 同IText 负责按钮相关的功能
ICheckBox.js, IRadio.js 部门主管， 同IText 负责复选框， 单选框功能
IInput.js 部门主管， 同IText 负责输入框功能, 但事多难度大