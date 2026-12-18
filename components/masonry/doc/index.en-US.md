---
category: Components
type: Layout
title: Masonry
cover: 'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/img/A*cELTRrM5HpAAAAAAOGAAAAgAegCCAQ/original'
description: Arranges items of different heights into columns.
---

## When To Use

Use Masonry to display images or cards of different heights. Items keep their input order in the DOM. Each item goes in the shortest column unless it specifies a column.

## API

Import `NzMasonryComponent` and, for typed templates, `NzMasonryItemDirective` from `ng-zorro-antd/masonry`.

### nz-masonry

| Property           | Description                                                 | Type                                   | Default |
| ------------------ | ----------------------------------------------------------- | -------------------------------------- | ------- |
| `[nzItems]`        | Items in reading order                                      | `readonly NzMasonryItem<T>[]`          | `[]`    |
| `[nzColumns]`      | Fixed or responsive column count                            | `NzMasonryColumns`                     | `3`     |
| `[nzGutter]`       | Spacing in pixels, optionally per axis and breakpoint       | `NzMasonryGutter`                      | `0`     |
| `[nzFresh]`        | Continuously observe item size changes                      | `boolean`                              | `false` |
| `[nzItemRender]`   | Shared item template                                        | `TemplateRef<NzMasonryItemContext<T>>` | -       |
| `[nzClassNames]`   | Classes for the `root` and `item` elements                  | `NzMasonrySemanticClassNames<T>`       | -       |
| `[nzStyles]`       | Inline styles for the `root` and `item` elements            | `NzMasonrySemanticStyles<T>`           | -       |
| `(nzLayoutChange)` | Emits the items with their resolved columns, in input order | `NzMasonryLayoutItem<T>[]`             | -       |

A responsive value uses the largest matching viewport breakpoint with a supplied value. The available breakpoints are `xs`, `sm`, `md`, `lg`, `xl`, `xxl` and `xxxl`. If no breakpoint matches, columns fall back to the supplied `xs` value, then to one column. A narrower container changes the item widths while the viewport determines the responsive column count.

A single `NzMasonryGap` applies to both axes. Use `[horizontal, vertical]` to set them independently. Each gap is a number or a breakpoint map. A missing horizontal value becomes zero. A missing vertical value inherits the resolved horizontal value. An explicit zero is used as supplied.

Masonry measures on item and container changes and when images load or fail. Set `nzFresh` to also measure when rendered items change size independently of the container. `nzLayoutChange` emits after layout and skips equivalent results, including measurements that only change item offsets or container height. The event includes item content and data, with `column` set to the resolved column.

### NzMasonryItem

| Property  | Description                                                                                       | Type                                                                          |
| --------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `key`     | Unique identifier. An omitted key tracks the item by its input index                              | `string \| number`                                                            |
| `data`    | Item data passed to the renderer and layout event                                                 | `T`                                                                           |
| `column`  | Zero-based column override. On shrink, an out-of-range column uses the last column                | `number`                                                                      |
| `height`  | Optional height metadata. Use it in a template to set a height. Layout measures the rendered item | `number`                                                                      |
| `content` | Item-specific content. Null or undefined uses the shared renderer                                 | `TemplateRef<NzMasonryItemContext<T>> \| string \| number \| boolean \| null` |

Use `[nzMasonryItem]="items"` on an `ng-template` to infer the type of `data` from the collection. Its export exposes `templateRef` for `nzItemRender` or `content`. The implicit template variable is the item with its resolved `column` and zero-based `index`. The context also exposes `data`, `index` and `column` as named variables.

### Semantic DOM

- `root` is the `nz-masonry` host.
- `item` is the wrapper for each rendered item.

Both customization inputs accept an object or a function receiving `NzMasonrySemanticContext<T>`. Read `props.columns` for the resolved column count. Supply CSS units for lengths in inline styles. Masonry sets item position and width, and the root height can be overridden with `root.height`.
