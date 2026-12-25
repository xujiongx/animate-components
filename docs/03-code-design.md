# 家庭档案 App — 技术与代码设计

| 项 | 内容 |
| --- | --- |
| 文档版本 | v0.1 |
| 关联需求 | [01-requirements.md](./01-requirements.md) |
| 关联设计 | [02-design.md](./02-design.md) |

---

## 1. 技术选型

| 层级 | 选型 | 理由 |
| --- | --- | --- |
| 框架 | React 18 + TypeScript | 与 animal-island-ui peer 对齐 |
| 构建 | Vite | 轻量、快速 HMR |
| UI | `animal-island-ui` + `naive-icons` | 项目指定风格 |
| 路由 | `react-router-dom` v6 | 简单声明式路由，易做布局嵌套 |
| 状态 | React Context + `useReducer`（或 Zustand，二选一） | 首期本地数据、无服务端；优先 Context 降依赖 |
| 持久化 | `localStorage`（JSON） | 零后端 MVP |
| 表单 | 库内 `Form` / `useForm` | 与视觉统一 |
| 日期 | 原生 `YYYY-MM-DD` 字符串 | 避免额外日期库；展示层再格式化 |
| 测试（可选） | Vitest + Testing Library | M3 后再补关键 domain 测试 |

**不引入**：UI 杂库、CSS-in-JS 运行时、服务端、鉴权 SDK。

---

## 2. 工程目录

```
animal/
├── docs/
│   ├── 01-requirements.md
│   ├── 02-design.md
│   └── 03-code-design.md          ← 本文件
├── public/
├── src/
│   ├── main.tsx                   # 入口：引入 animal-island-ui/style
│   ├── App.tsx                    # Router + Cursor 根壳
│   ├── styles/
│   │   └── app.css                # 仅布局；颜色用 var(--animal-*)
│   ├── app/
│   │   ├── router.tsx
│   │   └── providers.tsx          # ArchiveProvider 等
│   ├── layouts/
│   │   ├── AppLayout.tsx          # 响应式壳：侧栏 / 底 Tab
│   │   ├── Sidebar.tsx
│   │   └── MobileTabBar.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── OnboardingPage.tsx
│   │   ├── MembersPage.tsx
│   │   ├── MemberDetailPage.tsx
│   │   ├── TimelinePage.tsx
│   │   ├── DocumentsPage.tsx      # P1
│   │   ├── SearchPage.tsx         # P1
│   │   └── SettingsPage.tsx
│   ├── features/
│   │   ├── family/
│   │   │   ├── FamilyHero.tsx
│   │   │   └── family-form.tsx
│   │   ├── members/
│   │   │   ├── MemberCard.tsx
│   │   │   ├── MemberFormDrawer.tsx
│   │   │   └── MemberAvatar.tsx
│   │   ├── events/
│   │   │   ├── EventCard.tsx
│   │   │   ├── EventFormDrawer.tsx
│   │   │   └── TimelineList.tsx
│   │   ├── documents/             # P1
│   │   └── settings/
│   │       └── DataPanel.tsx
│   ├── domain/
│   │   ├── types.ts               # 领域类型
│   │   ├── id.ts                  # createId()
│   │   └── selectors.ts           # 纯函数查询 / 筛选
│   ├── store/
│   │   ├── archive-store.ts       # state + reducer
│   │   ├── archive-context.tsx
│   │   └── persistence.ts         # load / save localStorage
│   ├── hooks/
│   │   ├── useMediaQuery.ts
│   │   └── useArchive.ts
│   └── utils/
│       ├── date.ts
│       └── export-import.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### 分层约定

| 层 | 职责 | 禁止 |
| --- | --- | --- |
| `pages/` | 拼装布局与 feature，处理路由参数 | 直接操作 localStorage |
| `features/` | 可复用 UI 块 + 局部交互 | 定义全局持久化格式 |
| `domain/` | 类型与纯函数 | 依赖 React |
| `store/` | 状态、命令、持久化 | 写具体像素样式 |
| `layouts/` | 导航壳 | 业务表单逻辑 |

---

## 3. 领域模型

```ts
/** src/domain/types.ts */

export type MemberRelation =
  | 'self'
  | 'spouse'
  | 'child'
  | 'parent'
  | 'grandparent'
  | 'other';

export type MemberThemeColor =
  | 'default'
  | 'app-pink'
  | 'app-blue'
  | 'app-yellow'
  | 'app-orange'
  | 'app-teal'
  | 'app-green'
  | 'app-red'
  | 'lime-green'
  | 'yellow-green'
  | 'brown'
  | 'warm-peach-pink'
  | 'purple';

export type EventType =
  | 'birthday'
  | 'festival'
  | 'travel'
  | 'study'
  | 'work'
  | 'health'
  | 'other';

export type DocumentType =
  | 'id'
  | 'certificate'
  | 'medical'
  | 'education'
  | 'other';

export interface Family {
  id: string;
  name: string;
  createdAt: string; // ISO
  updatedAt: string;
}

export interface Member {
  id: string;
  name: string;
  relation: MemberRelation;
  birthday?: string; // YYYY-MM-DD
  gender?: 'male' | 'female' | 'unset';
  bio?: string;
  themeColor: MemberThemeColor;
  createdAt: string;
  updatedAt: string;
}

export interface LifeEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: EventType;
  memberIds: string[];
  body?: string;
  place?: string;
  mood?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FamilyDocument {
  id: string;
  name: string;
  type: DocumentType;
  memberId?: string;
  expireOn?: string; // YYYY-MM-DD
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ArchiveState {
  version: 1;
  family: Family | null;
  members: Member[];
  events: LifeEvent[];
  documents: FamilyDocument[];
}
```

### 关系说明

- 首期**不建图数据库**：亲缘用 `Member.relation` 相对「家庭视角」标签表达
- `LifeEvent.memberIds` 多对多关联成员
- `FamilyDocument.memberId` 可选归属

### 持久化 Schema

```ts
const STORAGE_KEY = 'family-archive/v1';

// localStorage[STORAGE_KEY] = JSON.stringify(ArchiveState)
```

- `version` 用于后续迁移；升级时写 `migrate(old) => ArchiveState`
- 导出文件：同结构 JSON，文件名建议 `family-archive-YYYYMMDD.json`

---

## 4. 状态管理设计

### 4.1 Action 一览

```ts
type ArchiveAction =
  | { type: 'HYDRATE'; payload: ArchiveState }
  | { type: 'CREATE_FAMILY'; payload: { name: string } }
  | { type: 'UPDATE_FAMILY'; payload: { name: string } }
  | { type: 'ADD_MEMBER'; payload: Omit<Member, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_MEMBER'; payload: { id: string; patch: Partial<Member> } }
  | { type: 'REMOVE_MEMBER'; payload: { id: string } }
  | { type: 'ADD_EVENT'; payload: Omit<LifeEvent, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_EVENT'; payload: { id: string; patch: Partial<LifeEvent> } }
  | { type: 'REMOVE_EVENT'; payload: { id: string } }
  | { type: 'ADD_DOCUMENT'; payload: Omit<FamilyDocument, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_DOCUMENT'; payload: { id: string; patch: Partial<FamilyDocument> } }
  | { type: 'REMOVE_DOCUMENT'; payload: { id: string } }
  | { type: 'IMPORT_ALL'; payload: ArchiveState }
  | { type: 'RESET' };
```

### 4.2 不变式（Reducer 内保证）

1. 删除成员时：从所有 `events[].memberIds` 移除该 id；资料 `memberId` 置空
2. `CREATE_FAMILY` 时若已有 family，拒绝或先 `RESET`（产品上引导清空）
3. 所有写入更新 `family.updatedAt` 与实体 `updatedAt`
4. `IMPORT_ALL` 校验 `version` 与必要字段，失败则不改动内存态并 Notification 报错

### 4.3 持久化时机

```
dispatch → reducer → newState → useEffect(save(newState))
```

`HYDRATE` 在 Provider mount 时从 `persistence.load()` 同步读取。

### 4.4 对外 Hook

```ts
function useArchive() {
  // { state, dispatch, selectors... }
}

function useFamily() { /* state.family */ }
function useMembers() { /* state.members */ }
function useTimeline(filters) { /* selectors.filterEvents(...) */ }
```

---

## 5. 路由设计

```tsx
/<-- OnboardingPage（无 family 时）
/app                  AppLayout
  /app                → HomePage
  /app/members        → MembersPage
  /app/members/:id    → MemberDetailPage
  /app/timeline       → TimelinePage
  /app/documents      → DocumentsPage   // P1
  /app/search         → SearchPage      // P1
  /app/settings       → SettingsPage
```

守卫逻辑：

- `family == null` → 只能进 `/` onboarding
- `family != null` 访问 `/` → redirect `/app`

---

## 6. 关键模块接口

### 6.1 选择器（纯函数）

```ts
// domain/selectors.ts
sortEventsByDate(events, 'desc' | 'asc'): LifeEvent[]
filterEvents(events, { memberId?, type?, year? }): LifeEvent[]
eventsForMember(events, memberId): LifeEvent[]
recentEvents(events, limit): LifeEvent[]
searchArchive(state, keyword): { members; events; documents }
```

### 6.2 UI 组件 Props（示意）

```ts
// MemberCard: 展示用，点击进详情
interface MemberCardProps {
  member: Member;
  onClick?: () => void;
}

// EventFormDrawer: 受控打开
interface EventFormDrawerProps {
  open: boolean;
  initial?: LifeEvent | null; // null = 新建
  members: Member[];
  onClose: () => void;
  onSubmit: (value: EventInput) => void;
}
```

表单提交只抛 **领域 input**，由 page/hook `dispatch`，组件不直接碰 storage。

---

## 7. 响应式实现要点

```ts
// hooks/useMediaQuery.ts
useIsMobile(): boolean  // (max-width: 767px)
```

`AppLayout`：

```tsx
{isMobile ? <MobileTabBar /> : <Sidebar />}
<main>{<Outlet />}</main>
```

表单容器：

```tsx
<Drawer
  open={open}
  placement={isMobile ? 'bottom' : 'right'}
  height={isMobile ? '85%' : undefined}
  width={isMobile ? undefined : 400}
  typewriter={false} // Drawer 无此 prop；Modal 才有
  ...
/>
```

注意：以组件真实 props 为准；Drawer / Modal 不要传不存在的属性。

---

## 8. 样式策略

1. `main.tsx` **仅一次** `import 'animal-island-ui/style'`
2. `app.css` 只写布局：flex/grid、断点、页面 padding
3. 颜色、圆角、字体、过渡全部 `var(--animal-*)`
4. **禁止**用 `className`/`style` 覆盖库组件的颜色、圆角、阴影
5. 根节点包裹 `<Cursor>`；关于页可用 `<Footer />`

---

## 9. 错误与反馈

| 场景 | 方式 |
| --- | --- |
| 保存成功 | `Notification.success` |
| 校验失败 | 表单项错误态 + 简短文案 |
| 删除确认 | `Modal` + danger 主按钮 |
| 导入失败 | `Notification.error`，保持旧数据 |
| 加载态 | 首屏本地同步几乎瞬时；列表可用 `Skeleton` 做路由切换占位（可选） |

---

## 10. 数据量与性能预期

| 规模 | 策略 |
| --- | --- |
| 成员 < 50，事件 < 1000 | 全量内存 + 全量渲染时间线即可 |
| 事件 > 1000 | 时间线按年虚拟分组或分页（后续） |
| 图片头像 | 若启用 base64，单张限制与总 quota 提示（后续） |

---

## 11. 安全与隐私

- 无后端、无追踪 SDK
- 导出文件含明文家庭信息，设置页需提示「妥善保管导出文件」
- 不清空即长期存于本机浏览器；换设备需用户自行导入

---

## 12. 实现顺序（与里程碑对齐）

### M1 — 脚手架

1. Vite + React + TS 初始化
2. 安装 `animal-island-ui`、`naive-icons`、`react-router-dom`、`classnames`
3. 入口引入样式；`AppLayout` 空壳 + 断点导航
4. 路由能在页面间跳转

### M2 — 核心闭环

1. `ArchiveState` + reducer + localStorage
2. Onboarding 创建家庭
3. 成员 CRUD + 列表 / 详情
4. 事件 CRUD + 时间线 + 首页最近回忆

### M3 — 增强

1. 资料模块
2. 搜索
3. 导入导出 / 重置
4. 空状态与文案打磨

### M4 — 体验

1. 动效与 Notification 统一
2. 移动端 Drawer 手感
3. 边界情况（删成员级联等）测试

---

## 13. 代码约定

1. 组件文件 PascalCase；hooks / utils camelCase
2. 类型优先从 `domain/types` 导入，页面不重复定义实体
3. 只从 `animal-island-ui` 包根导入，禁止深路径
4. 不发明组件 props；以安装后的 `.d.ts` 为准
5. Select / 受控 Input 必须带 `value` + `onChange`
6. 中文 UI 文案集中时可后续抽 `i18n/zh-CN.ts`（首期可内联）

---

## 14. 风险与对策

| 风险 | 对策 |
| --- | --- |
| localStorage 容量 / 清除 | 设置页强调导出；导入校验 |
| 库为非商用许可 | README 声明 CC BY-NC；仅个人/演示 |
| 族谱表达力不足 | PRD 已降为关系标签；后续再评估树形视图 |
| 移动端表单过长 | Drawer + 分组 Collapse，避免 Modal 塞长表 |

---

## 15. 验收标准（开发视角）

- [ ] `family == null` 与有数据两种路径可走通
- [ ] 刷新后数据仍在
- [ ] 成员 / 事件增删改查符合不变式
- [ ] 767 / 1024 断点导航形态正确
- [ ] 无违规视觉（黑字、冷灰、深导入、原生按钮等）
- [ ] 导出 JSON 可再导入恢复

---

## 16. 下一步

文档评审通过后，按 **M1** 初始化 Vite 工程并落地布局壳，再进入 M2 领域实现。
