---
order: 2
version: 22.3.0
title:
  zh-CN: 连线避让与紧凑布局
  en-US: Edge routing and compact layout
---

## zh-CN

切换布局，观察 12 位评委的分数如何汇总。开启 `defaultEdge.avoidNodes` 后，连线会尽量绕开节点，节点位置保持不变。开启 `layout.compact` 后，图还会根据可用空间尝试将同层节点分列，并让密集的无标签连线共用部分路径。

## en-US

Switch modes to see how scores from 12 judges come together. Set `defaultEdge.avoidNodes` to route edges around nodes without moving them. Set `layout.compact` to also let nodes in the same rank wrap into columns when space allows. Dense edges without labels can then share parts of their paths.
