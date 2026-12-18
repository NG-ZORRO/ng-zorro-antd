---
category: Components
type: 布局
title: Masonry
subtitle: 瀑布流
cover: 'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/img/A*cELTRrM5HpAAAAAAOGAAAAgAegCCAQ/original'
description: 将不同高度的内容排列成多列。
---

## 何时使用

用于展示不同高度的图片或卡片。条目在 DOM 中保持输入顺序。未指定列的条目会放入当前最短的一列。

## API

从 `ng-zorro-antd/masonry` 导入 `NzMasonryComponent`。使用类型化模板时，一并导入 `NzMasonryItemDirective`。

### nz-masonry

| 参数               | 说明                               | 类型                                   | 默认值  |
| ------------------ | ---------------------------------- | -------------------------------------- | ------- |
| `[nzItems]`        | 按阅读顺序提供的条目               | `readonly NzMasonryItem<T>[]`          | `[]`    |
| `[nzColumns]`      | 固定或响应式列数                   | `NzMasonryColumns`                     | `3`     |
| `[nzGutter]`       | 像素间距，可分别配置横纵间距和断点 | `NzMasonryGutter`                      | `0`     |
| `[nzFresh]`        | 持续监听子项尺寸变化               | `boolean`                              | `false` |
| `[nzItemRender]`   | 共用条目模板                       | `TemplateRef<NzMasonryItemContext<T>>` | -       |
| `[nzClassNames]`   | `root` 与 `item` 的语义类名        | `NzMasonrySemanticClassNames<T>`       | -       |
| `[nzStyles]`       | `root` 与 `item` 的语义行内样式    | `NzMasonrySemanticStyles<T>`           | -       |
| `(nzLayoutChange)` | 按输入顺序返回带实际列号的条目     | `NzMasonryLayoutItem<T>[]`             | -       |

响应式配置使用当前视口匹配且配置了值的最大断点。可用断点包括 `xs`、`sm`、`md`、`lg`、`xl`、`xxl` 和 `xxxl`。列数无匹配时，回退到配置中的 `xs`，再回退到一列。容器宽度变化会改变每列宽度，响应式列数由视口宽度决定。

单个 `NzMasonryGap` 作用于横纵两个方向。用 `[横向, 纵向]` 分别设置，每个值可用数字或断点配置。缺省横向间距为 0，缺省纵向间距继承实际横向间距。显式设置为 0 时使用 0。

条目或容器变化，以及图片加载完成或失败时，瀑布流会重新测量。开启 `nzFresh` 后，子项自身尺寸变化也会触发测量。`nzLayoutChange` 在布局生效后触发，相同结果会被去重。仅坐标或容器高度变化时，事件结果保持相同。事件保留条目的内容和数据，并将 `column` 改为实际列号。

### NzMasonryItem

| 参数      | 说明                                                    | 类型                                                                          |
| --------- | ------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `key`     | 唯一标识。省略后按输入下标追踪                          | `string \| number`                                                            |
| `data`    | 供渲染模板和布局事件使用的条目数据                      | `T`                                                                           |
| `column`  | 指定从 0 开始的列号。列数缩减时，超出的列号落在最后一列 | `number`                                                                      |
| `height`  | 可在模板中使用的高度数据。布局以条目的渲染高度为准      | `number`                                                                      |
| `content` | 条目专用内容。值为 `null` 或 `undefined` 时使用共用模板 | `TemplateRef<NzMasonryItemContext<T>> \| string \| number \| boolean \| null` |

在 `ng-template` 上使用 `[nzMasonryItem]="items"` 可以从条目集合推断 `data` 的类型。该指令导出的 `templateRef` 可传给 `nzItemRender` 或 `content`。模板隐式变量是带实际列号 `column` 和从 0 开始的下标 `index` 的条目，也可单独读取 `data`、`index` 和 `column`。

### 语义化结构

- `root` 是 `nz-masonry` 宿主。
- `item` 是每个条目的包裹元素。

两个定制输入均接受对象或函数。函数接收 `NzMasonrySemanticContext<T>`，其中 `props.columns` 是实际列数。行内样式中的长度请带上 CSS 单位。条目的尺寸与位置由瀑布流设置，容器高度可以通过 `root.height` 覆盖。
