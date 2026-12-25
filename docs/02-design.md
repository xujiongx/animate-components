# 家庭档案 App — 产品与视觉设计文档

| 项 | 内容 |
| --- | --- |
| 文档版本 | v0.1 |
| 设计系统 | animal-island-ui（暖色岛屿风） |
| 关联需求 | [01-requirements.md](./01-requirements.md) |

---

## 1. 设计目标

把「家庭档案」做成一本**可翻阅的温暖生活手账**，而不是后台管理系统：

- 一眼认出品牌气质：羊皮纸底、泥土棕字、薄荷绿主色
- 第一屏即完整构图：品牌名 + 一句引导 + 主操作，不做仪表盘堆砌
- 交互有「游戏按钮」的轻微立体感，但不花哨

---

## 2. 视觉语言

### 2.1 风格关键词

温暖 · 圆润 · 手账 · 岛屿 · 轻动效

### 2.2 Token（运行时使用 `var(--animal-*)`）

| 语义 | 用途 |
| --- | --- |
| `--animal-bg` / `--animal-bg-content` | 页面底、内容区 |
| `--animal-text` / `--animal-text-body` | 标题 / 正文（禁止纯黑） |
| `--animal-primary*` | 主按钮、关键强调、选中态 |
| `--animal-radius-sm` ~ `pill` | 卡片 ≥12px；按钮/输入 50px pill |
| `--animal-ease` + duration | 过渡 0.15–0.35s |

自定义布局、装饰、空状态插画容器**只许**用上述 Token，禁止硬编码冷灰底或 `#000` 字色。

### 2.3 字体

Nunito + Noto Sans SC（由 `animal-island-ui/style` 引入）。UI 正文字重 ≥ 400；禁止用等宽字体做界面文案。

### 2.4 图标

统一使用 `naive-icons` 组件，禁止 emoji / 手写 SVG / 其他图标库。

### 2.5 硬性约束（违规即 Bug）

1. 交互元素圆角不低于 12px；按钮与输入为 pill
2. 3D 堆叠阴影仅用于 primary / danger-primary 按钮
3. Card 无 box-shadow；Modal 保持 blob clip-path；Title 保持燕尾丝带
4. 焦点环用黄（输入）或薄荷绿（按钮），禁止冷蓝
5. 优先使用库组件，不裸写原生 `<button>` / `<input>` / `<select>`

---

## 3. 布局与断点

| 断点 | 宽度 | 布局 |
| --- | --- | --- |
| mobile | < 768px | 单栏内容 + 底部 Tab；主内容 `padding: 16px`；最大内容宽 100% |
| tablet | 768–1023px | 顶栏导航或窄侧栏；内容区 max-width 720px 居中 |
| desktop | ≥ 1024px | 左侧导航（约 220px）+ 内容区；内容 max-width 960px |

### 3.1 栅格与间距

- 页面内垂直节奏：`16 / 24 / 32`（对应 Token spacing 习惯）
- 卡片间距：移动端 12–16px，PC 16–24px
- 列表项最小触控高度：≥ 44px

### 3.2 双端导航对照

```
Mobile                          Desktop
┌─────────────────┐             ┌──────┬──────────────────┐
│  Top bar (家庭名) │             │ Logo │  页面标题 / 操作   │
├─────────────────┤             │ Nav  ├──────────────────┤
│                 │             │ 首页 │                  │
│   Page content  │             │ 成员 │   Page content   │
│                 │             │ 时间线│                  │
├─────────────────┤             │ 资料 │                  │
│ 홈 成员 时间线 更多 │             │ 设置 │                  │
└─────────────────┘             └──────┴──────────────────┘
```

底部「更多」打开 Drawer：资料、搜索、设置。

---

## 4. 页面设计

### 4.1 首次进入 / 空状态（Hero）

**一屏一构图**（非 Dashboard）：

| 元素 | 说明 |
| --- | --- |
| 品牌 | 「家庭档案」大标题（`Title size="large"`） |
| 一句支持文案 | 「把家人的故事，轻轻收进小岛里」 |
| CTA | 主按钮「创建我的家庭」；次按钮「载入示例」（可选） |
| 氛围 | 页面羊皮纸底 + 轻量装饰分隔（`Divider`），**禁止**首屏堆统计卡片 |

动效建议：

1. Title / 文案淡入上移（0.25–0.35s）
2. 主按钮轻微入场延迟
3. 全局 `Cursor` 包裹，增强岛屿感

### 4.2 首页（概览）

结构（首屏之后可滚动，但首屏仍克制）：

1. `Title`：家庭名称
2. 一句今日问候或「共 N 位家人 · M 条回忆」
3. 快捷操作区：`Button`「添加成员」「记下大事」
4. 「最近回忆」列表（最多 3–5 条，`Card hoverable`）
5. 「家人」横向滚动头像条（移动端）/ 网格（PC）

**禁止**：首屏放统计条、日程条、多块营销卡片。

### 4.3 成员列表

- 网格：移动端 2 列；PC 3–4 列
- 每项：`Card hoverable` + 色块头像（姓氏字）+ 姓名 + 关系 `Tag`
- 右上或底部固定「添加成员」主按钮（移动端可用 FAB 式固定底右，但样式仍用库 Button）

### 4.4 成员详情

1. 顶部名片区：色块头像、姓名、关系、生日
2. `Tabs`：相关事件 | 资料 | 简介
3. 操作：编辑（Drawer 或独立页）、删除（Modal 确认）

移动端：编辑用全屏感 Drawer（`placement="bottom"` 或 `right`）。  
PC：可用侧 Drawer 或居中表单页。

### 4.5 时间线

- 垂直时间轴：日期节点 + 事件卡片
- 顶栏筛选：`Select`（类型）+ 成员筛选（`Select` 或 Tag 多选简化为单选 MVP）
- 空状态：`Card type="dashed"` + 引导按钮

事件卡片内容：标题、类型 Tag、关联成员小点、摘要一行。

### 4.6 新增 / 编辑表单

统一用 `Form` + `FormItem` + `Input` / `Select` / `Radio`：

- 移动端：底部 Drawer 承载表单，footer 放取消 / 保存
- PC：右侧 Drawer（宽 ~400）或居中 Modal（动态字段多时 Drawer 更合适）
- Modal 用于短确认；长表单避免塞进 Modal

### 4.7 资料页（P1）

列表 + `Tag` 类型；点击进详情 Drawer。到期日将近可用 `Card color="app-yellow"` 提示（非 toast 轰炸）。

### 4.8 搜索（P1）

顶部 `Input allowClear`；结果分区：成员 / 事件 / 资料。无结果时 dashed Card。

### 4.9 设置

`Collapse` 分组：家庭信息 / 数据管理 / 关于。

- 导出、导入、清空：危险操作走 Modal + `Button type="primary" danger`

---

## 5. 组件映射（页面 → animal-island-ui）

| UI 需求 | 组件 |
| --- | --- |
| 页面大标题 / 章节 | `Title` |
| 内容块 / 列表项容器 | `Card` / `Card hoverable` / `Card type="dashed"` |
| 主操作 / 次操作 / 危险 | `Button` type primary / default / danger |
| 表单 | `Form` `FormItem` `Input` `Select` `Radio` `Checkbox` `Switch` |
| 分段内容 | `Tabs` `Collapse` `Divider` |
| 确认 / 短提示对话 | `Modal`（`typewriter={false}` 用于动态内容） |
| 表单与移动菜单 | `Drawer` |
| 状态标签 | `Tag` |
| 加载占位 | `Skeleton` |
| 全局趣味光标 | `Cursor` |
| 页脚 | `Footer`（设置/关于页可用） |
| 操作反馈 | `Notification` 命令式 API |
| 图标 | `naive-icons` |

---

## 6. 色彩语义（成员主题色）

成员 `themeColor` 映射到 `Card.color` / `Title.color` 同族色板，保证档案卡片可辨识：

| 语义示例 | Card color |
| --- | --- |
| 默认 | `default` |
| 温暖 | `app-yellow` / `app-orange` / `warm-peach-pink` |
| 清新 | `app-teal` / `app-green` / `lime-green` |
| 柔和 | `app-pink` / `app-blue` |

同一家庭内尽量避免多人同色；创建时轮询推荐色。

---

## 7. 动效规范

| 场景 | 行为 |
| --- | --- |
| 页面切换 | 内容淡入 0.2–0.25s，`var(--animal-ease)` |
| 卡片 hover（PC） | 库自带 translateY(-2px) |
| 列表增删 | 高度/透明度过渡 ≤ 0.35s |
| Modal / Drawer | 使用组件自带动效，不叠自定义弹跳 |
| 按钮 | 仅主按钮保留 3D press 感 |

动效数量建议：全局至少 2–3 处有意设计（入场、导航反馈、成功 Notification），避免到处弹跳。

---

## 8. 文案语气

- 用「记下大事」「家人们」而非「创建实体」「用户管理」
- 删除确认：「真的要送走这份回忆吗？此操作无法恢复。」
- 空状态：「还没有故事，要不要先写下一件小事？」

---

## 9. 关键页面线框（文字）

### 移动端首页

```
[ Title: 王家小岛 ]
把家人的故事收在这里
[ 添加成员 ]  [ 记下大事 ]
—— 最近回忆 ——
[ Card: 2024-10-01 秋游 …… ]
[ Card: 2023-05-20 毕业典礼 ]
—— 家人们 ——
( 爸 ) ( 妈 ) ( 我 ) ( + )
=========== Tab Bar ===========
```

### PC 成员详情

```
| Nav |  [名片 Card]  姓名 · 关系 · 生日     [编辑]
|     |  Tabs: 事件 | 资料 | 简介
|     |  事件列表 Cards ……
```

---

## 10. 设计验收清单

- [ ] 首屏无仪表盘堆砌，品牌名可读且不被副标题压过
- [ ] 无纯黑字、无冷灰底、无冷蓝焦点
- [ ] 按钮/输入为 pill；卡片圆角 ≥ 12px
- [ ] Modal 为 blob；Title 为丝带
- [ ] 图标全部来自 naive-icons
- [ ] 320px 宽下无横向撑破；1024px 下侧栏+内容完整
- [ ] 自定义样式仅使用 `--animal-*`

---

## 11. 文档关联

- 需求：[01-requirements.md](./01-requirements.md)
- 代码设计：[03-code-design.md](./03-code-design.md)
