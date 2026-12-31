---
order: 13
title: 更新日志
toc:
  depth: 2
tag: '{{version}}'
---

`ng-zorro-antd` 严格遵循 [Semantic Versioning 2.0.0](https://semver.org/lang/zh-CN/) 语义化版本规范。

### 发布周期

- 修订版本号：每周五会进行日常 bugfix 更新。（如果有紧急的 bugfix，则任何时候都可发布）
- 次版本号：每月发布一个带有新特性的向下兼容的版本。
- 主版本号：含有破坏性更新和新特性，不在发布周期内。

---

## 22.3.0

`2026-12-31`

### Features

- **graph:** 支持通过 `defaultEdge.avoidNodes` 让连线避开节点，通过 `layout.compact` 按可用空间紧凑排列同层节点 ([#10134](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10134)) ([928ee00](https://github.com/NG-ZORRO/ng-zorro-antd/commit/928ee00a56376da53b0f60b3cdc2a6ecb009838a))
- **menu,dropdown:** 支持通过 `nzSelectedKeys` 和 `nzKey` 设置菜单和下拉菜单的选中项 ([#10076](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10076)) ([19e1326](https://github.com/NG-ZORRO/ng-zorro-antd/commit/19e1326c3d823c541cb67cd7700343c099cfc6d3))

### Bug Fixes

- **anchor:** 滚动后正确更新当前高亮的锚点链接 ([#10085](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10085)) ([aefd0e7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/aefd0e7907b4b3a4f27cd2e1402f5d09cc49e731))
- **avatar:** 修复祖先元素的 CSS 变换导致头像文字缩放异常的问题 ([#10124](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10124)) ([82b0179](https://github.com/NG-ZORRO/ng-zorro-antd/commit/82b01794dd777740733c8bd36a9c5b9b2c8500d9))
- **calendar:** 日期适配器的语言环境变化时同步更新日历文案 ([#10081](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10081)) ([fbcd0b3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fbcd0b382c20a331d828f626944d47a297335dc9))
- **cascader:** 选项变化后忽略之前请求返回的懒加载结果 ([#10108](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10108)) ([6e6a9a0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6e6a9a0b216491fd85086a3c13626093a8e5e2fc))
- **cascader:** 使用键盘导航时让当前选项保持可见 ([#10129](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10129)) ([a20d91e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a20d91ee7b3f5f2ff1d038e1cc763453671890a5))，修复 [#7335](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7335)
- **date-picker:** 修复从右到左布局下范围选择面板和时间列的对齐问题 ([#10125](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10125)) ([012a639](https://github.com/NG-ZORRO/ng-zorro-antd/commit/012a639caf8cf3e06eb82099a76c4f9d9d8ecb0a))
- **drawer:** 抽屉模板正确保留 `nzData` 传入的 `false`、`0`、空字符串和 `null` ([#10118](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10118)) ([6f7c433](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6f7c4336b2ec266f7b418fbd2e41623b2eb56575))
- **i18n:** 补齐并修正巴西葡萄牙语（`pt_BR`）文案 ([#10132](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10132)) ([e9050ae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e9050ae09e0bd02711e7bceb5b1aa371d9d58574))
- **i18n:** 补齐法语（`fr_FR`）翻译 ([#10104](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10104)) ([89c9c74](https://github.com/NG-ZORRO/ng-zorro-antd/commit/89c9c74a7971456c30cd7f235f3b9792ff854ca5))
- **i18n:** 补齐越南语（`vi_VN`）翻译 ([#10102](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10102)) ([03fb1d3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/03fb1d35fe9a6ec1956cde9d6274a310aeb445aa))
- **i18n:** 修正印地语（`hi_IN`）翻译 ([#10089](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10089)) ([5698904](https://github.com/NG-ZORRO/ng-zorro-antd/commit/56989041a5b21d7bdb220a4dd9a5d926ae6e3823))
- **i18n:** 修正蒙古语（`mn_MN`）的上一页文案 ([#10113](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10113)) ([4528be8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4528be86cddfcf7e14102d60e06e443d74e631c7))
- **i18n:** 修正阿塞拜疆语（`az_AZ`）表单中可选字段的文案 ([#10115](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10115)) ([ec84367](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ec8436762f799474c6953c9a0deb71ee27b91aff))
- **i18n:** 修正阿拉伯语（`ar_EG`）文案和拼写 ([#10111](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10111)) ([e433cf9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e433cf99a813ba69840795fa4f41845d98135459))
- **menu:** 修复下拉菜单中菜单项和子菜单标题的样式 ([#10098](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10098)) ([d2cd8b3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d2cd8b34ff25d627237992c4026ebce886f7af0a))，修复 [#10097](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10097)
- **rate:** 修复从右到左布局下方向键调整评分的方向 ([#10117](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10117)) ([fa1690a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fa1690a010a3887a57f15ff8ebdd53b308578318))
- **schematics:** 生成 `side-menu` 和 `topnav` 布局时遵循 Angular CLI 22.3 的组件默认配置 ([#10073](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10073)) ([fc490cf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fc490cf46f865c97f13d3ea685009094b83676d6))
- **select:** 修复使用自定义字体时搜索文字被截断的问题 ([#10095](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10095)) ([0546d3d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0546d3df3f28926b60b4a67f71e70b0c208c14b5))，修复 [#9547](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9547)
- **slider:** 拖动结束时确保 `nzOnAfterChange` 的值在当前上下限内 ([#10075](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10075)) ([8483a3b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8483a3b41568836ba5793617040de4c0988fbfed))
- **slider:** 点击刻度标签时选中对应的精确刻度值 ([#10133](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10133)) ([d99df4e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d99df4e88c33955078acadcd7ef88f7e4a584d31))，修复 [#8526](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8526)
- **table:** 修复滚动偏移量含小数时到达表格最右端仍显示阴影的问题 ([#10126](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10126)) ([a5b9046](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a5b9046ed162d203835740687ee08be5f845e108))，修复 [#6588](https://github.com/NG-ZORRO/ng-zorro-antd/issues/6588)
- **table:** 延后测量滚动条宽度，保持展开行与表格列对齐 ([#10127](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10127)) ([cfed857](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cfed8578edf5a49eee9a2e983749940f513e2485))
- **table:** 修复筛选或排序变化时 `nzQueryParams` 发出旧值的问题 ([#10093](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10093)) ([7abeeb0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7abeeb078f89736604b3ebfc3a422590b59f43b4))，修复 [#10080](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10080)
- **tooltip:** 触发元素滚出可视区域时隐藏文字提示 ([#10096](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10096)) ([caa752c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/caa752c170621b2f437e5447bd15affe6a2e778d))
- **tree:** 开启 `nzCheckStrictly` 时仅输出已勾选节点的键值 ([#10014](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10014)) ([01d9ee4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/01d9ee4500cc3870b76c3530243947c072d6cc11))，修复 [#8601](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8601)
- **upload:** 拒绝移除文件时继续上传该文件 ([#10105](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10105)) ([d0f72c8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d0f72c840cd31b2643f6ad997601a649fd3e8e20))

### Performance Improvements

- **select:** 更新选中项时只复制一次选项列表，减少多选时的开销 ([#10028](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10028)) ([a13e04c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a13e04c858983e204a7817651984964aad58a9a4))

## 22.2.1

`2026-11-19`

### Bug Fixes

- **button:** 移除文本按钮中冲突的交互样式 ([#10049](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10049)) ([1ce86a2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1ce86a2dd86ee4ae27c4b83227d0619b9a4dba9f)), 修复 [#9971](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9971)
- **date-picker:** 高亮完整的周范围 ([#10036](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10036)) ([4ca0362](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4ca03623dffe88373b848cfa90625bce049b84b3))
- **i18n:** 恢复从 i18n 入口导出 `NZ_DATE_LOCALE` ([#10051](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10051)) ([349d1f7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/349d1f77af68116741c8670e1c6eead715f4f801))
- **modal:** 确保动画未运行时弹窗生命周期仍能正常完成 ([#10045](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10045)) ([6d8021b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d8021ba2588512c141d00173394186288df22af))
- **packaging:** 添加 `rxjs` peer dependency ([#10048](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10048)) ([4717b4d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4717b4d695e164b6108aa5debcc53080e1497cbd))

## 22.2.0

`2026-11-04`

### Features

- **date-picker:** 支持自定义清除图标 ([#10001](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10001)) ([84598cc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/84598cc23f6cadb452b96adcc456549a34ae2eac)), 修复 [#6781](https://github.com/NG-ZORRO/ng-zorro-antd/issues/6781)
- **date-picker:** 支持 `nzPrefix` ([#9964](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9964)) ([6713f84](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6713f8419cb58c4c60954375ae2ad61304c417c6))
- **drawer:** 支持页脚指令和动态配置 ([#10019](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10019)) ([f2084c3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f2084c3eb536c520b95e326891d64a08bb63b1aa))
- **menu:** 支持为子菜单设置 `nzTheme` ([#9976](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9976)) ([d4342a0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d4342a0f49b3417602242ba3274d6f62f0b2fdf0))
- **select:** 为选项标签模板提供选项上下文 ([#9963](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9963)) ([a52daf4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a52daf49421cf87136d2266ec2542cd8cbb35558))

### Bug Fixes

- **auto-complete:** 默认将浮层与 `nz-input-wrapper` 对齐 ([#10035](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10035)) ([8f8b3c7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8f8b3c77be789ae06260dc946d874d3b951b83fe))
- **auto-complete:** 避免销毁已重新打开的浮层 ([#9996](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9996)) ([42b3fb9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/42b3fb9dc48319c8051b84976a04a7d0af45ad20))
- **descriptions:** 修正条目内边距 ([#9999](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9999)) ([83aec8c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/83aec8cb40ff16d40706f89ead3bf58374b728a0))
- **drawer:** 在 zoneless 模式下于关闭延时结束后刷新视图 ([#10017](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10017)) ([53de3a2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/53de3a21806fc1f2b190cb3ff15a35633190069a))
- **i18n:** 补充 `tr_TR` 缺失的翻译 ([#10025](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10025)) ([914538c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/914538cec16e53e06b40c092880720f1adbab992))
- **i18n:** 在 `ro_RO` 中使用罗马尼亚日期格式 ([#10012](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10012)) ([d8b3d05](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d8b3d05bf32fcbc11ed6595edb86ab30f41aeeb4))
- **i18n:** 在 `tr_TR` 中使用土耳其日期格式 ([#10026](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10026)) ([0a1a1fe](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0a1a1feb50877452d8b1be57ba8492634487e21a))
- **input-number:** 未获得焦点时禁用滚轮控制 ([#10029](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10029)) ([7a90747](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7a9074755064bfc754e046e1dac377216ce941eb))
- **input-number:** 失焦时同步显示值 ([#10030](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10030)) ([949250a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/949250ad2223586a16215df263c4c12bc6ee6a6e))
- **table:** 恢复固定列中的文本省略效果 ([#10015](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10015)) ([7a04e96](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7a04e965b37b7b45514ee6ad3ffb48e963b9c125))
- **table:** 销毁时取消表头滚动同步订阅 ([#10037](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10037)) ([9e6379e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9e6379e0c6f2240ee8981c121df54f05ffcaf19b))

### Deprecations

- **core:** 弃用 `NzDestroyService`，请改用 Angular 的 `DestroyRef`；计划在 v24 移除 ([#9998](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9998)) ([049d4de](https://github.com/NG-ZORRO/ng-zorro-antd/commit/049d4de89996b36398552da5e5739ac10eeb807c))

## 22.1.2

`2026-10-09`

### Bug Fixes

- **\*:** 将内部 `ngModel` 控件设为独立控件，避免 `NG01354` 错误 ([#9986](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9986)) ([5ac745b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5ac745b2ecdfa4bd197e34d4f8441ec80b39589d))
- **i18n:** 补充 `ro_RO` 缺失的翻译 ([#10002](https://github.com/NG-ZORRO/ng-zorro-antd/issues/10002)) ([54c7573](https://github.com/NG-ZORRO/ng-zorro-antd/commit/54c7573d97ee6842017e4407dd056c0196e8c234))
- **icon:** 通过 CSSOM 设置旋转样式，以兼容严格的 CSP ([#9990](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9990)) ([e95d13f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e95d13f784d22ae8dc7073d3ab7767c947126886))
- **image:** 使用 Escape 关闭预览时遵循 `nzKeyboard` 配置 ([#9983](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9983)) ([10a07e4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/10a07e40308a097d3e5636d3dc1ca9fe39815939)), 修复 [#9980](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9980)
- **modal:** 确保关闭前遮罩淡出动画播放完成 ([#9967](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9967)) ([fb93d6b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fb93d6b6fca3349f28bff5d85946e5dc5686be4e))
- **tooltip,popover,popconfirm:** 避免触摸操作后合成的鼠标事件误触发悬浮显示 ([#9881](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9881)) ([58fc4bb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/58fc4bb58a5095c7f11b305375b92c32d382297b))

## 22.1.1

`2026-09-22`

### Bug Fixes

- **date-picker:** 将 `aria-selected` 和 `aria-disabled` 应用于网格单元格 ([#9968](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9968)) ([e07388b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e07388bb550baeb3da87881a42a2617f9444a6e2))
- **input:** 修复搜索按钮的边框圆角 ([#9972](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9972)) ([6a44eff](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6a44eff4be805797a3794de196d888ee69ba6fac))
- **menu:** 浮层移除时重置子菜单状态 ([#9966](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9966)) ([6058afa](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6058afa2d3fea67c0db8d8bdf5d3fae47659f5c5))
- **rate:** 使用 `tabindex="0"` 保持文档焦点顺序 ([#9970](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9970)) ([52682e5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/52682e5371dfbf3b5af8d0665052ff51a394f5b0))
- **slider:** 修复与 Signal Forms 配合使用时的初始化问题 ([#9961](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9961)) ([9f42b30](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9f42b3012452317e3a1ceb7a3fbbda84017e0317))
- **table:** 修复模态框动画期间列宽测量不正确的问题 ([#9960](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9960)) ([cfe390e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cfe390e18430d834928ec4f263f2925a0771d58e))

## 22.1.0

`2026-09-17`

### Features

- **auto-complete:** 支持自定义浮层定位元素 ([#9946](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9946)) ([ae7c405](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ae7c405674fac3d23848f6f751170638195fef36))
- **auto-complete:** 支持 `nzDropdownMatchSelectWidth` 配置下拉框宽度 ([#9879](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9879)) ([909e499](https://github.com/NG-ZORRO/ng-zorro-antd/commit/909e499b62b9273935281d317833e11f5a552235))
- **avatar:** 支持响应式尺寸 ([#9801](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9801)) ([584928e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/584928e8dae2bc485d3b22d247070c70e16b26f3))
- **core-time:** 支持在注入上下文中使用日期适配器配置工厂 ([#9952](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9952)) ([0108fb7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0108fb70aa8c9d43e6955af7000fc4fef6e4effc))
- **cron-expression:** 支持 `nzStatus` 并同步表单校验状态 ([#9895](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9895)) ([9408016](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9408016a38f380500c9e01f4b8cc99588fd045c3))
- **icon:** 新增 Anthropic、Claude、DeepSeek、Gemini、Qwen 等品牌图标 ([#9909](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9909)) ([73401ac](https://github.com/NG-ZORRO/ng-zorro-antd/commit/73401ac7a6338d1352bc10de675eabc5ddda7505))

### Bug Fixes

- **cdk:** 响应尺寸观察器禁用状态的变化 ([#9923](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9923)) ([4ef7d34](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4ef7d34430506a687c3ebab2925b0eb9eb609161))
- **color-picker:** 重复设置等效灰度值时保留色相 ([#9938](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9938)) ([eea2bb4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/eea2bb4f4d5be404a42467bbcebc0815ec6c3f39))
- **core:** 清理拖拽事件监听器 ([#9922](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9922)) ([68ea6c8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/68ea6c89203da31a7ed360d44a64a11f06372581))
- **date-picker:** 支持范围选择器与 Signal Forms 配合使用 ([#9911](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9911)) ([991645f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/991645f9a05a4fbd801eef7ed6fdb86a3893213a))
- **descriptions:** 修复调整尺寸时数据丢失的问题 ([#9942](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9942)) ([bcf0ee0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/bcf0ee0ea1e2403494d37cfad9dc638bba94e1e8))
- **drawer:** 避免抽屉数据覆盖信号输入 ([#9889](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9889)) ([1ea1bd8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1ea1bd8de610ebb5b3fbb23fe4e1dd93c5c666c6))
- **graph:** 移除 SVG 变换中的无效单位 ([#9950](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9950)) ([b3ddf73](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b3ddf739138f77c38f610ee6fba2b7b6b68eda27))
- **i18n:** 补充 `en_GB`、`en_AU` 和默认语言缺失的翻译区块 ([#9913](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9913)) ([ffa75af](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ffa75af0b658c775df4ec65d0793f3eea73b3790))
- **i18n:** 补充 `ar_EG` 缺失的翻译 ([#9912](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9912)) ([b3eadd4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b3eadd4e6ef57ddac079d273bbc752314ad9ddbc))
- **icon:** 保留自定义 `aria-label` 值 ([#9934](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9934)) ([929d16e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/929d16e86f90f8419b531ef48415926dbd03b2cd))
- **icon:** 避免首个子节点不是元素时旋转报错 ([#9921](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9921)) ([6d3169b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d3169bead57ea8d7ee307b988e1b7da485ddd91))
- **input:** 支持通过 Signal Forms 写入值 ([#9908](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9908)) ([753a714](https://github.com/NG-ZORRO/ng-zorro-antd/commit/753a71459da1daf15d5fec8e6f782c4e359e8b71))
- **input-number:** 只读时禁止通过键盘调整数值 ([#9925](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9925)) ([a6a1c9c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a6a1c9c1c0557156fbde1e0a095781e82efb9b8b))
- **modal:** 关闭时播放遮罩动画 ([#9920](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9920)) ([9f1e6ae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9f1e6aecfbb06eeb7e21667b18540b4c6fed0382))
- **segmented:** 切换排列方向时重新计算滑块样式 ([#9937](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9937)) ([8419827](https://github.com/NG-ZORRO/ng-zorro-antd/commit/84198271c4e10ce6ba4a929abc2c7a09728eebc3))
- **select:** 避免在父表单中触发 `ngModel` 警告 ([#9945](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9945)) ([a2a6837](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a2a6837dcc46abc08102d5cba404b3472b907d94))
- **select:** 防止下拉选项溢出 ([#9849](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9849)) ([#9957](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9957)) ([844ac55](https://github.com/NG-ZORRO/ng-zorro-antd/commit/844ac55b512666042bcf52371fc5b01c34979afc))

### 样式与升级说明

- **style:** 使用 CSS 逻辑属性合并 LTR 与 RTL 样式，并移除独立的 RTL 样式文件。直接导入已移除 `style/rtl.less` 文件的项目需改为使用组件样式入口。 ([#9892](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9892)) ([8cfb6be](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8cfb6be3bf6f0f8aeec3e1a6a9619aaf85c94f28))
- **anchor:** 自定义主题需将 `@anchor-link-top` 迁移为 `@anchor-link-padding-block`，将 `@anchor-link-left` 迁移为 `@anchor-link-padding-inline-start`；`@anchor-link-padding` 已移除，请分别配置这两个新变量。 ([#9892](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9892)) ([8cfb6be](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8cfb6be3bf6f0f8aeec3e1a6a9619aaf85c94f28))
- **tabs:** 标签间距统一使用 `@tabs-horizontal-gutter`，自定义主题需迁移 `@tabs-horizontal-margin` 和已移除的 `@tabs-horizontal-margin-rtl` 配置。 ([#9892](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9892)) ([8cfb6be](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8cfb6be3bf6f0f8aeec3e1a6a9619aaf85c94f28))

## 22.0.1

`2026-08-07`

### Bug Fixes

- **dropdown:** 修复滑动动画方向 ([#9897](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9897)) ([af3ab06](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af3ab0638d9ed578b6d8555cec35f74644ac0fe0))
- **input:** 支持 Signal Forms 状态 ([#9891](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9891)) ([4c64359](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4c64359f2cb2365ca84ff05a1358cd91150c9123))
- **mention:** 支持在非空格字符后触发提及 ([#9896](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9896)) ([5c5be2c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5c5be2c4aad3bc5ab8e5f0f8bf2a8266ee57f3b9))
- **modal:** 关闭后保留拖拽位置 ([#9884](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9884)) ([86bd6b6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/86bd6b6db751dae29478795cd4c37536fa681077))
- **select:** 滚动至初始选中项 ([#9890](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9890)) ([4eb3dcc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4eb3dccd11a41512e1d4106b1a467e009fd8040c)), 关闭 [#9886](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9886)

## 22.0.0

`2026-07-21`

### Features

- 所有组件均使用 OnPush ([#9824](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9824)) ([b50ea34](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b50ea34e298ff153f1809b96ca3d4c0a6d8b9082))
- **\*:** 新增日期适配器支持 ([#9858](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9858)) ([d578c8b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d578c8bd619743f7a4c77f092d5d43b8b196e6e2))
- **upload:** 支持自定义操作和额外内容 ([#9850](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9850)) ([fd0a22c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fd0a22ce174188418fe2a420eb668158f1ceba48))

### Bug Fixes

- **form:** 修复 signal form 兼容性问题 ([#9831](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9831)) ([f57fd67](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f57fd67fd49b3b274a8b8e54de22f230b82624da))
- **select:** 修复滚动加载更多选项时下拉菜单滚动位置丢失的问题 ([#9872](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9872)) ([1cfeaf9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1cfeaf920c1c5bce5e2c35177123af25ae14afaa))

### ⚠ BREAKING CHANGES

日期相关组件不再内置默认日期引擎适配器。使用日期相关组件的应用需要在应用配置中显式提供日期适配器；如需保持旧版本基于 date-fns 的行为，可在 `app.config.ts` 中配置 `provideNzDateFnsAdapter()`。

`date-fns` 已升级至 v4。直接使用 `date-fns` API 的应用需要更新 import 和相关用法，以兼容 v4 版本。([#9868](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9868)) ([a865a89](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a865a89832e1382dc291c1028c2ae58f47891987))

移除以下在过去的版本中标记为废弃的 API:

| Module                        | API                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| `ng-zorro-antd/button`        | `NzButtonComponent#nzSearch`                                                         |
| `ng-zorro-antd/cascader`      | `NzCascaderComponent#nzDisplayWith`                                                  |
| `ng-zorro-antd/collapse`      | `nz-collapse-panel[nzDisabled]`                                                      |
| `ng-zorro-antd/core/form`     | `NzFormNoStatusService`                                                              |
| `ng-zorro-antd/core/services` | `NzBreakpointKey`                                                                    |
| `ng-zorro-antd/dropdown`      | `NzDropDownModule`                                                                   |
| `ng-zorro-antd/grid`          | `EmbeddedProperty`                                                                   |
| `ng-zorro-antd/input`         | `textarea[nzAutosize]`, `AutoSizeType`, `NzAutosizeDirective`                        |
| `ng-zorro-antd/input`         | `nz-input-group`, `NzInputGroupComponent`, `NzInputGroupWhitSuffixOrPrefixDirective` |
| `ng-zorro-antd/input`         | `[nz-input-group-slot]`, `NzInputGroupSlotComponent`                                 |
| `ng-zorro-antd/input`         | `NzInputDirective#nzStepperless`                                                     |
| `ng-zorro-antd/message`       | `NzMessageData#state`                                                                |
| `ng-zorro-antd/modal`         | `nzOnOk` / `nzOnCancel` input usage                                                  |
| `ng-zorro-antd/tooltip`       | `cdkConnectedOverlayPush`                                                            |
| `ng-zorro-antd/transfer`      | `NzTransferSearchComponent`, `[nz-transfer-search]`                                  |
| `ng-zorro-antd/upload`        | `nz-upload[nzTransformFile]`, `NzUploadTransformFileType`                            |
| `ng-zorro-antd/upload`        | `ZipButtonOptions#transformFile`                                                     |

## 21.3.3

`2026-07-18`

### Bug Fixes

- **date-picker:** 保持范围选择行为 ([#9873](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9873)) ([1e595e0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1e595e0c47448e752904840bbd595c7fb7144827))
- **dropdown,menu:** 为重命名的导出添加已弃用别名 ([#9860](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9860)) ([9ca8d3d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9ca8d3d3f7a7761bf5125fdc5a4fd8dc1bc942e3)), 关闭 [#9527](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9527)
- **i18n:** 补充 `ja_JP` 缺失翻译 ([#9857](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9857)) ([3bae672](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3bae672c7a07906f844dbb1d505a8590305e0fc0))
- **i18n:** 补充 `ko_KR` 缺失翻译 ([#9864](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9864)) ([c32e64e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c32e64e578fc1620c9babfc4aa7f24ea08394a32))
- **select:** 恢复虚拟滚动占位元素宽度 ([#9874](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9874)) ([200ac21](https://github.com/NG-ZORRO/ng-zorro-antd/commit/200ac21a53376b9a7e148f6eeb928d5ade3a76d5))

## 21.3.2

`2026-06-27`

### Bug Fixes

- **schematics:** 确保 schematics 以 commonjs 格式发布 ([#9848](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9848)) ([1196369](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1196369990a04b9d52283efd64dfcb0f99532bd7))
- **select:** 防止下拉选项溢出 ([#9849](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9849)) ([a2b5d1f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a2b5d1f9229465be97b163a62564ef774ecd3cf9))

## 21.3.1

`2026-06-05`

### Bug Fixes

- **\*:** 应用 outlined 变体样式类 ([#9806](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9806)) ([e5f536b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e5f536b3a4be7c309b5563f01a3e367c00376e9f))
- **cascader,select,tree-select:** 修复滑动动画方向 ([#9814](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9814)) ([487a511](https://github.com/NG-ZORRO/ng-zorro-antd/commit/487a511467660f06f1d2c4bde961d00ccf2177e2))
- **color-picker:** 修复滑块样式 ([#9802](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9802)) ([af91cf5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af91cf5aa8a5c6cd0a1a35a2a31d6df1e0743e11))
- **date-picker:** 修复切换年月后星期的高亮不显示问题 ([#9812](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9812)) ([1a6312a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1a6312a85cd2fbe477171a4249edb7b953f1e2b9))
- **pagination,table:** 修复 page size 为 0 时的崩溃问题 ([#9813](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9813)) ([ef6bc8a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ef6bc8a4b5d01aa84ea513e47ac9346b3208b628))
- **tree-select:** 修复 placement 类名 ([#9809](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9809)) ([3fcd43d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3fcd43dfbb59ed2ef4d75164eaa4e0e0b4e90edf))

## 21.3.0

`2026-05-22`

### Features

- **cascader:** 支持 `nzPopupRender` 属性 ([#9751](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9751)) ([fcd9be8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fcd9be841f9bf7b761f4f5729c95c37e8eeaf7eb))
- **cascader:** 对齐 Ant Design Cascader 的 Open 受控行为 ([#9747](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9747)) ([91293df](https://github.com/NG-ZORRO/ng-zorro-antd/commit/91293df0dc4c103733934abfdcfdbca39aa4c50c))
- **cron-expression:** 升级 `cron-parser` 至 v5 ([#9757](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9757)) ([ff5c160](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ff5c160d46627cd6dcbc1d4870a5dbf4ba26d458))
- **form:** 支持混合布局 ([#9755](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9755)) ([db46533](https://github.com/NG-ZORRO/ng-zorro-antd/commit/db465330dcd5f128ddd8ae55a092559e108ca9ff))
- **grid:** 为 row 指令新增 `nzWrap` 属性 ([#9789](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9789)) ([ece8bae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ece8bae11241e579d7a675ee93b01242eee825d8))
- **grid:** 新增 `xxxl` (1920px) 断点，支持 FHD 屏幕 ([#9792](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9792)) ([0e091b5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0e091b55df80721a622c82a2cf39043047bfb5b4))
- **grid:** `nzAlign` 和 `nzJustify` 支持响应式对象类型 ([#9790](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9790)) ([1293d42](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1293d424130c4baea1030e983132d1ce1c1509cb))
- **grid:** `nzGutter` 支持 CSS 字符串单位 ([#9786](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9786)) ([e330e21](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e330e2163730e6d661eb741b8b78202903d0d286))
- **upload:** 支持 `nzId` 属性 ([#9783](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9783)) ([a27cd9a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a27cd9a612c1e1912e341c9828187947c8c4cfc0))

### Bug Fixes

- **cascader:** 在多选模式下应用 `nzLabelRender` ([#9775](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9775)) ([7f188f2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7f188f2f91168391edf1b5a5880ba645d0f1dc46))
- **color-picker:** 修复当触发元素靠近视口边缘时弹出框被裁剪的问题 ([#9784](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9784)) ([284e6d3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/284e6d300673953a22df7db5afaf92b2fac005f1))
- **date-picker:** 修复使用 signal 表单时初始值未设置的问题 ([#9778](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9778)) ([aff39fb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/aff39fb786c0f0a292d1785c006132c65460d11a))
- **descriptions:** 修复 `NG0956` 错误 ([#9781](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9781)) ([7f1b3ec](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7f1b3ecfd04d0d0f3e455475e5cc8819fdc38b91))
- **float-button:** 对齐 Ant Design FloatButton 的 Open 受控行为 ([#9754](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9754)) ([f19811d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f19811d4d56d7d1ab529d7baa3ce14076cf448a9))
- **input-number:** 当输入框为只读时阻止滚轮事件 ([#9785](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9785)) ([c857db8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c857db8c5847878a16df79f05f162692bd94b984))
- **input-number:** 修复输入过长时文字与操作按钮重叠的问题 ([#9768](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9768)) ([7c3272c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7c3272c01ccf307702f2a3440c8ff501cb9c86c6))

## 21.2.2

`2026-04-13`

### Bug Fixes

- **input:** 使用 ng control 值初始化 value ([#9748](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9748)) ([c650b8a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c650b8a1793b2f5e8178d422fc8d7726c2bf263b))
- **input:** 修复使用 ngModel 时值不正确的问题 ([#9745](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9745)) ([69f4efd](https://github.com/NG-ZORRO/ng-zorro-antd/commit/69f4efd309e2bb8b47cceca086db9448fabfd3bc))
- **select:** 快速滚动导致 `scrollToBottom` 输出未被触发 ([#8771](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8771)) ([9c302a6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9c302a63de4f0b6055e08666574b708b9af9a2b8))
- **select:** 修复懒加载路由下过渡动画异常的问题 ([#9756](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9756)) ([49be18e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/49be18e777ca6ccba512ecb3c424121735f0f86c))

## 21.2.1

`2026-03-30`

### Bug Fixes

- **mention:** 修复表单更新触发异常问题 ([#9734](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9734)) ([0ccef3a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0ccef3aff94c7d267e63a88d2e975e6ee84e1f0f))
- **select,tree-select,mention,cascader:** 修复 Safari 浏览器下下拉框位置不正确的问题 ([#9742](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9742)) ([2e25d3b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2e25d3beeee4430bbf920fc4b7fd40d87cb5bd33))

## 21.2.0

`2026-03-20`

### Features

- **alert:** 支持轮播的公告 ([#9697](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9697)) ([6b45037](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6b45037e4d71d7df60942ead1fab0ed06ac31911))
- **form:** 新增 `nzVariant` 属性，改变表单内所有组件的变体 ([#9694](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9694)) ([51d6eb6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/51d6eb6e1c3b18e3a5dca7da266476a091ac2eaf))
- **input-number:** `nzOnStep` 回调事件透出 `emitter` ([#9716](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9716)) ([f83af1e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f83af1e87a6eaab041c38f0ed7b26ff8d84568c4))
- **input:** 支持自定义 input-wrapper 的计数逻辑 ([#9645](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9645)) ([2450a60](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2450a60e12b9707f71d603092207485decc9d127))
- **tabs:** 新增 `nzIndicator` 属性，支持自定义 tab 的指示条 ([#9704](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9704)) ([02befe7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/02befe7a77e2a67f41312bb498cc34372f3408c1))

### Bug Fixes

- **modal:** 修复弹窗打开时动画闪烁的问题 ([#9728](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9728)) ([56ad81d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/56ad81d90ee7bf5b63f53b4e4c5cb53785ae5c12))
- **select:** 修复 Safari 浏览器下下拉框位置不正确的问题 ([#9724](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9724)) ([1081620](https://github.com/NG-ZORRO/ng-zorro-antd/commit/10816209670407610b53ce8f2051fbd354fb620e))

## 21.1.1

`2026-03-06`

### Bug Fixes

- **anchor:** 修复 `nzHref` 无法处理数字类型的 id ([#9683](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9683)) ([fc8a096](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fc8a096bef670cf65df2cda8cbd2f4042fdc840c))
- **carousel:** 修复窗口大小改变时高度无法响应式变化的问题 ([#9612](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9612)) ([b5558ae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b5558ae679831fa5abc1d9e4ba23c85be5a0d690))
- **cascader:** 优化弹出气泡内边距样式 ([#9699](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9699)) ([b16da90](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b16da905867fc8235d413b44e32ba3233a74dadb))

## 21.1.0

`2026-02-05`

### Features

- **collapse:** 同步最新 antd 样式 ([#9680](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9680)) ([4eec05f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4eec05f06def8d001e5f716372cee97859a7a5fa)) ([#9678](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9678)) ([2483498](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2483498b7f841eb2caede9cfe0ed975f1e6b284c))
- **form:** 新增 `nzSize` 参数，支持设置表单组件尺寸 ([#9606](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9606)) ([785ca6f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/785ca6fc0dec71e84b6817a650d3976f39814518))
- **time-picker:** 新增 `nzPrefix` 参数，支持自定义前缀 ([#9647](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9647)) ([8d75887](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8d75887faee74f7a371e4c6ca9825e30375bd295))
- **time-picker:** 新增 `nzNeedConfirm` 参数，配置为 `true` 时需点击确认按钮才能完成选择 ([#9638](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9638)) ([9f887af](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9f887af5e14332ecabab52560db548dbabe0158f))
- **time-picker:** 新增 `nzPlacement` 参数，支持设置选择框弹出的位置 ([#9630](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9630)) ([931b3f4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/931b3f45489c410d8f00a987b74e215fe630dfec))

## 21.0.2

`2026-01-23`

### Bug Fixes

- **i18n:** 更新 `he_IL` 国际化文案 ([#9658](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9658)) ([a3410a0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a3410a0c60eea5367f7c9bb56da378e96920ba8c))
- **form:** 修复禁用动画时校验信息无法消失的问题 ([#9660](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9660)) ([798a556](https://github.com/NG-ZORRO/ng-zorro-antd/commit/798a5566388a03d88e64799f0b568c5e7130709e))
- **menu:** 修复禁用动画时子菜单无法消失的问题 ([#9661](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9661)) ([79ffce9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/79ffce9621fde0f41e10de822ba8aa45dfdda7ae))

## 21.0.1

`2026-01-16`

### Bug Fixes

- 修复样式文件中 keyframes 样式缺失的问题 ([#9653](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9653)) ([49ec060](https://github.com/NG-ZORRO/ng-zorro-antd/commit/49ec0605b31eef0a3d790319d55d9f44492b4c0b))
- **collapse:** 修复折叠状态下出现幽灵滚动区域的问题 ([#9649](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9649)) ([5378f8b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5378f8beec14f7b47e0a54b6c81583592825ffa1))

## 21.0.0

`2026-01-09`

### Code Refactoring

- 迁移至 native animation API，您可以按需移除依赖 `@angular/animations`

### Features

- **color-picker:** 新增 `nzPresets` 参数支持预设颜色 ([#9341](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9341)) ([d59ec99](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d59ec995b42726470ebaea39ec7a52f5c9c5e58d))
- **core:** 新增 `provideNzNoAnimation` provider 用于禁用动画效果 ([#9555](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9555)) ([c945e81](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c945e81ce5966f34e7a96a8bccbf628a5b8d8c06))
- **date-picker:** 日期范围选择顺序颠倒时确保能输出正确的范围 ([#9518](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9518)) ([d0b3185](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d0b3185fb2ae891a164d3b4f28e4f68add8e166b))
- **float-button:** 悬浮按钮组合新增动画效果 ([#9413](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9413)) ([b40ad91](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b40ad91b26aee48fc86d92da48071751f8345ab4))
- **input-number:** 支持鼠标滚轮控制 ([#9591](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9591)) ([6ce3545](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6ce354537ec59bd0c480eed61bb8f663d2429189))
- **input,input-number:** `focus` 方法新增额外参数 ([#9595](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9595)) ([c336711](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c3367110ccd53c5debd74799070ac6565c13c483))
- **qrcode:** 新增 `nzType` 和 `nzBoostLevel` 参数，`nzPadding` 类型从 `number | number[]` 调整为 `number` ([#9535](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9535)) ([5419b51](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5419b51781478369afe3c01fe24374f2f62eeffe))
- **tree-view:** 升级 tree-view 组件，支持 `nzLevelAccessor` 和 `nzChildrenAccessor` ([#9003](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9003)) ([ae9ad57](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ae9ad576292671f3228361733b47e890d425e713))
- **upload:** 新增 `nzMaxCount` 属性 ([#9424](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9424)) ([0bf13c3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0bf13c3fa5e41289315cf4d9642ed5aa7005af9e))

### Bug Fixes

- **i18n:** 更新 `fa_IR` 国际化文案 ([#9615](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9615)) ([1e8845d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1e8845d245ce7a98850390c61e65b301fb8fcc05))
- **popconfirm:** 允许设置 `nzIcon` 为 `null` 以隐藏图标 ([#9569](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9569)) ([760b587](https://github.com/NG-ZORRO/ng-zorro-antd/commit/760b58745a1b377d4008825a3d4c157d8a1bd590))
- **select:** 单选模式下 `nzAutoClearSearchValue` 不应生效 ([#9605](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9605)) ([4720c21](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4720c2175dd2bc937d8ccbf66ab804c4782f23d4))
- **tree:** 不再阻止右键点击树节点标题的默认行为 ([#9532](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9532)) ([900efad](https://github.com/NG-ZORRO/ng-zorro-antd/commit/900efad5b0a04b1a0aca2c68728f01ed8dc4ef3b))

### ⚠ BREAKING CHANGES

- **back-top:** 移除，请使用 `float-button` 替代
- **color-picker:** 简化 DOM 结构，移除 `nzClick` output 不必要的参数
- **input-number-legacy:** 移除，请使用 `input-number` 替代
- **qrcode:** `nzPadding` 类型从 `number | number[]` 调整为 `number`
- **statistic:** 重命名 `NzStatisticNumberComponent` 为 `NzStatisticContentValueComponent`
- **tabs:** 移除已弃用的 `nz-tabset` selector
- **tree-view:** 移除 `nzTreeControl`，请使用 `nzLevelAccessor` 或 `nzChildrenAccessor` 替代
- **watermark:** 将引入路径 `ng-zorro-antd/water-mark` 调整为 `ng-zorro-antd/watermark`

移除以下在过去的版本中标记为废弃的 API:

| Module                              | API                                    |
| ----------------------------------- | -------------------------------------- |
| `ng-zorro-antd/back-top`            | `*`                                    |
| `ng-zorro-antd/input-number-legacy` | `*`                                    |
| `ng-zorro-antd/dropdown`            | `NzDropdownButtonDirective`            |
| `ng-zorro-antd/core`                | `NzHighlightModule`                    |
| `ng-zorro-antd/auto-complete`       | `NZ_AUTOCOMPLETE_VALUE_ACCESSOR`       |
| `ng-zorro-antd/checkbox`            | `nz-checkbox-wrapper`                  |
| `ng-zorro-antd/date-picker`         | `NzDatePickerComponent#nzBorderless`   |
| `ng-zorro-antd/input`               | `NzInputDirective#nzBorderless`        |
| `ng-zorro-antd/input-number`        | `NzInputNumberComponent#nzBordered`    |
| `ng-zorro-antd/mention`             | `NZ_MENTION_TRIGGER_ACCESSOR`          |
| `ng-zorro-antd/select`              | `NzSelectComponent#nzBorderless`       |
| `ng-zorro-antd/time-picker`         | `NzTimePickerComponent#nzBorderless`   |
| `ng-zorro-antd/tooltip`             | `NzToolTipModule` `NzToolTipComponent` |

统一组件命名规范，变化如下：

| Module      | Original                      | Current                       |
| ----------- | ----------------------------- | ----------------------------- |
| `core`      | `NzConfig#backTop`            | `NzConfig#floatButton`        |
| `core`      | `NzConfig#dropDown`           | `NzConfig#dropdown`           |
| `dropdown`  | `NzDropDownModule`            | `NzDropdownModule`            |
| `dropdown`  | `NzDropDownADirective`        | `NzDropdownADirective`        |
| `menu`      | `NzIsMenuInsideDropDownToken` | `NzIsMenuInsideDropdownToken` |
| `watermark` | `NzWaterMarkModule`           | `NzWatermarkModule`           |
| `watermark` | `NzWaterMarkComponent`        | `NzWatermarkComponent`        |

### Deprecations

在 v21 中，以下 API 被标记为 **deprecated**，并将在下一个主要版本中移除。 请参考相关文档以获取更好的替代方案。

| Module                   | API                                                               |
| ------------------------ | ----------------------------------------------------------------- |
| `ng-zorro-antd/collapse` | `nz-collapse-panel[nzDisabled]`                                   |
| `ng-zorro-antd/input`    | `textarea[nzAutosize]`, `nz-input-group`, `[nz-input-group-slot]` |
| `ng-zorro-antd/upload`   | `nz-upload[nzTransformFile]`, `NzUploadTransformFileType`         |

## 20.4.4

`2025-12-12`

### Bug Fixes

- **icon:** 将 `nzSpin` 纳入变更检测逻辑，修复图标旋转状态在某些情况下无法及时更新 ([#9597](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9597)) ([46dc381](https://github.com/NG-ZORRO/ng-zorro-antd/commit/46dc3819244969963ca80eeac9f9c06482f48d29))
- **result:** 修复仅设置 `nzStatus` 时图标不显示的问题 ([#9568](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9568)) ([#9582](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9582)) ([b652105](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b652105ac71a022f4d7343e911f04fbeb2dee8d0))

## 20.4.3

`2025-11-28`

### Bug Fixes

- **form:** 修复无法禁用 nz-form-control 动画的问题 ([#9562](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9562)) ([5bccf96](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5bccf968ab8cbe4164fe09e691f6664ee2664a5c))
- **input:** 修复循环依赖问题 ([#9561](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9561)) ([8d5782d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8d5782d5ae35769fc73bcdb49d9d7897b9b92828))

## 20.4.2

`2025-11-21`

### Bug Fixes

- **cascader,select,date-picker,time-picker,tree-select:** 补充 `nzVariant` 全局配置类型定义 ([#9543](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9543)) ([221386b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/221386b45cc20d6bea689a5a4c10e35ff15b06b7))
- **button:** 优化 zoneless 模式下仅图标展示的逻辑 ([#9541](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9541)) ([9def420](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9def420d2da1a2b8a7993db814948151733ef772))

## 20.4.1

`2025-11-14`

### Bug Fixes

- **badge:** 修复十六进制 `nzColor` 不生效问题 ([#9517](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9517)) ([47d44ba](https://github.com/NG-ZORRO/ng-zorro-antd/commit/47d44ba4f826f882ee3a9de64994ad5ebd89daa5))
- **cascader:** 修复 zoneless `NG0100` 问题 ([#9504](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9504)) ([24b4e83](https://github.com/NG-ZORRO/ng-zorro-antd/commit/24b4e83e39fe3216d02857999df78cd4fbdc35fe))
- **color-picker:** 修复 `NG01350` 问题 ([#9525](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9525)) ([fbcb8c3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fbcb8c3f78c293bd510994a28de7295e4349576c))
- **dropdown:** 修复部分情形箭头位置不正确 ([#9519](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9519)) ([7ff7e09](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7ff7e09d4256e8b4bd54cf2e1e01f64cabadcf4d))
- **input:** 修复 nz-input-search `enterButton` 为空字符串时搜索图标不渲染 ([#9498](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9498)) ([6a40b0d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6a40b0db8cd23584cc4a268c16eec14cf6bbaf29))
- **result:** 修复 ng-content 中的 nz-result-icon 不生效的问题 ([#9511](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9511)) ([0e095a1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0e095a14e0bf6014cffcb95db007b750bfe84da7))
- **segmented:** 修复禁用动画效果时选中不生效的问题 ([#9512](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9512)) ([af8b531](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af8b53186469aa9858a9eaa883e3e597db65c598))
- **select:** 校正 small 尺寸下的字体大小 ([#9516](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9516)) ([6f79005](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6f7900548ccd128b430f7a09ee3ef07dd6ea482c))

## 20.4.0

`2025-10-31`

### Features

- **cascader:** 支持通过设置 `nzOpen` 使弹出面板完全受控 ([#9448](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9448)) ([4d5ec65](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4d5ec6536f64690319e0fd219dc4b07c724764db))
- **cascader:** 多选模式下支持通过 `ENTER` 按钮改变选项 checkbox 值 ([#9457](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9457)) ([e02f1f4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e02f1f45f6ae1d5836b1b751bb23bfa55c5f1c33))
- **float-button:** 新增 `nzBadge` 属性设置徽标 ([#9489](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9489)) ([12beec7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/12beec73fe3071e116788635ae17b1668d3b5ad8))
- **form:** 新增 `nzRequiredMark` 属性自定义必选与可选样式 ([#9447](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9447)) ([800b6cf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/800b6cf960af7c4dfce0378eeb9fd361d21ac06b))
- **input-number:** 新增前置和后置元素的 inputs 属性 ([#9451](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9451)) ([dbebd02](https://github.com/NG-ZORRO/ng-zorro-antd/commit/dbebd025cc5101d879301405f0e0ce4baca4bdf5))
- **input:** 新增 `nzAllowClear` 属性以及 `nzClear` 回调 ([#9452](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9452)) ([830b4b3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/830b4b3cced07ecc484375ab62a3593ac7140b39))
- **input:** 新增组件 `nz-input-wrapper` ([#9408](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9408)) ([a8e56ec](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a8e56ecbc5040dc36dd38881d2d3f7133c7c7991)), closes [#9403](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9403)
- **input:** 为 `nz-input-wrapper` 新增前置和后置元素的 inputs 属性 ([#9450](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9450)) ([763f69e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/763f69e7e35ef3697245e9074034d17f110c5876))
- **input:** 新增 `nz-input-search` 指令 ([#9483](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9483)) ([af6f590](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af6f590b30270205300e028287f205249b316efa))
- **input:** 新增 `nz-input-password` 指令 ([#9460](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9460)) ([f80832a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f80832a7741a6efd9049372a8759d710dc72bde4))
- **message:** 支持自定义样式 ([#9427](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9427)) ([2f866b3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2f866b31febe4c1f6dd784537fc8ca2b68a66a93))
- **pagination:** 新增 `nzAlign` 属性 ([#9433](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9433)) ([88d0864](https://github.com/NG-ZORRO/ng-zorro-antd/commit/88d08648570756e35b989f55e15bcb116175dbc2))
- **segmented:** `nzName` 未设置时支持默认 name ([#9466](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9466)) ([33f8142](https://github.com/NG-ZORRO/ng-zorro-antd/commit/33f8142626e337e1cef997bc99a289effcb64dd0))

### Bug Fixes

- **badge:** 修复 `nzColor` 未设置时 `nzStyle` 不生效的问题 ([#9486](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9486)) ([4424eb0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4424eb0a018c7d90fb74dfda6ceb5c54a080eb4d))
- **cascader:** 重新打开弹出面板时正确展示激活的列 ([#9456](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9456)) ([7802a39](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7802a39167d0efaf1bca5e829fa4907f7af54650))

## 20.3.1

`2025-09-17`

### Bug Fixes

- **drawer:** 修复 `NG0203` 问题 ([#9418](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9418)) ([7fb58ae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7fb58aea2f03902ce3b0ac626bed99b5d8de0c6b))

## 20.3.0

`2025-09-16`

### Features

- **carousel:** 新增 `nzArrows` 属性 ([#9355](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9355)) ([1b9714b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1b9714baf8d320b423f390d713af6533e0390f24))
- **check-list:** 清单项支持定义默认是否完成 ([#9343](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9343)) ([235b493](https://github.com/NG-ZORRO/ng-zorro-antd/commit/235b493705d297ccff21969f2d770b7f4eba7fb5))
- **i18n:** `provideNzI18n` 支持 factory function 作为参数 ([#9393](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9393)) ([1371265](https://github.com/NG-ZORRO/ng-zorro-antd/commit/13712654d1c3b5de2eabc577c22d0f98a59a8345))
- **mention:** 新增 `nzClear` 属性 ([#9377](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9377)) ([cbecebf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cbecebfda401b2fd873163638d3e2cc4dfd638c1))
- **mention:** 新增 `nzVariant` 属性 ([#9379](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9379)) ([d92568b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d92568b781bb16bfef55e645a15022ef54583ba1))
- **segmented:** 新增 `nzShape` 属性 ([#9368](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9368)) ([ffce6c3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ffce6c385a3c994132e096a33a83bd77d01a6b7b))
- **segmented:** 新增 `nzName` 属性并支持键盘交互 ([#9373](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9373)) ([ebd8bdc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ebd8bdc9d0c71fc6f691c7c900e8b43e26cc0e84))
- **upload:** `nzBeforeUpload` 支持 promise 返回类型 ([#9402](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9402)) ([cece107](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cece1077e5f375c225ae32973b863f8123520717))

### Bug Fixes

- **badge:** 设置 `nzColor` 后徽标渲染异常 ([#9376](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9376)) ([e9abf92](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e9abf9250ab8c7c902933688610e0f2c731b97b1))
- **input:** 修复 `underline` 变体下 hover 时样式问题 ([#9400](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9400)) ([74c2173](https://github.com/NG-ZORRO/ng-zorro-antd/commit/74c217382ed191b26990082586796f588fdd73c8))
- **segmented:** 修复 `NG0950` 错误 ([#9386](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9386)) ([e82fc01](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e82fc0186d2dc8061ff1db50aaa2e7b2f11beb9d))
- **select:** 修复多选模式下样式异常 ([#9409](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9409)) ([38f9065](https://github.com/NG-ZORRO/ng-zorro-antd/commit/38f90653569b46e28e317e040040e98bee595761))
- **schematics:** 在非 LESS 项目中，选择自定义主题后将 `less` 添加到 devDependencies ([#9412](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9412)) ([a18cffd](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a18cffd8e2dd6e39836f00a42c95f1f5699d1829))

## 20.2.1

`2025-08-31`

### Bug Fixes

- **segmented:** 带图标的和仅设置图标时正确渲染 ([#9367](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9367)) ([9d42b42](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9d42b42ad103e8ca498e65e7aa6ad7e72075d609))

## 20.2.0

`2025-08-29`

### Features

- **cascader:** 新增 `nzOpen` 属性控制可见性 ([#9339](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9339)) ([354c7cf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/354c7cfb9e9746fc55ccc3f5967721ab01737652))
- **collapse:** 新增 `nzCollapsible` 设置可折叠触发区域 ([#9349](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9349)) ([1ddbcaf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1ddbcaf8e8c5f47a5c2354ac61bf3da707e8a99c))
- **collapse:** 新增 `nzSize` 设置折叠面板大小 ([#9348](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9348)) ([b5c256d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b5c256da531b5b306f831c8ee05acf0139bc7ad3))
- **divider:** 新增 `nzSize` 设置分割线大小 ([#9346](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9346)) ([1f54536](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1f5453639f059c9058815834500e459df4082882))
- **dropdown:** 新增 `nzArrow` 属性控制是否展示箭头 ([#9329](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9329)) ([3686b73](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3686b7375839412b0db26f896fb810a4bdb2ae0c))
- **float-button:** `nzIcon` 支持字符串类型 ([#9302](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9302)) ([ce611e5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ce611e5d9096456e032db78acc886b5dde60220c))
- **segmented:** 新增 `nzVertical` 属性支持展示垂直方向 ([#9359](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9359)) ([52322cd](https://github.com/NG-ZORRO/ng-zorro-antd/commit/52322cd50c1d2883a0df7ca0aee91f803448315b))
- **select,tree-select,cascader:** 支持设置前缀和后缀图标 ([#9328](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9328)) ([527ffb6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/527ffb6efee5759e58c7472f1fae2a619092f246))
- **tag:** 导出 `NzTagColor` 类型 ([#9314](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9314)) ([1efd29e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1efd29ee1de0f77854dd75c10c9156d50013067d))

### Bug Fixes

- **carousel:** `nzDotPotion` 为 `left` 或 `right` 时指示点位置不正确 ([#9358](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9358)) ([f117ccb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f117ccb739754e5a1b73be844679357cc807a238))
- **range-picker:** 鼠标离开时清理 outline ([#9352](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9352)) ([573d092](https://github.com/NG-ZORRO/ng-zorro-antd/commit/573d092f6e332acaeb33dfc03c0e370be6753df8))
- **segmented:** 仅图标时应只渲染一个元素 ([#9363](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9363)) ([89d2168](https://github.com/NG-ZORRO/ng-zorro-antd/commit/89d216871b0a9127aa4adbf6a034b7e2e1febf2d))

## 20.1.3

`2025-08-22`

### Bug Fixes

- **i18n:** 更新 `cs_CZ` 国际化文案 ([#9334](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9334)) ([93e486e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/93e486eeb848fb3cbb2073f107ae7be4bba2457b))
- **i18n:** 更新 `sk_SK` 国际化文案 ([#9335](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9335)) ([ddefc7f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ddefc7f9e95cde34101896fd5bfe587ff1dd8a89))
- **cascader:** 动态绑定时 value 和 label 不正确的问题 ([#9338](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9338)) ([324ab5b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/324ab5b2ad281abb77344b9ca0dd66d4ca55e794))
- **popconfirm:** 正确渲染标题和图标 ([#9322](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9322)) ([2c83788](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2c837883853a77a5a8fe1c2245daa0548a7bb2d9))
- **select:** 修复使用 `TemplateRef` 作为 `nzNotFoundContent` 时关闭下拉框时抖动的问题 ([#9336](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9336)) ([366f8eb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/366f8ebcd79900a4d6a512b72094af3494c55871))

## 20.1.2

`2025-08-08`

### Bug Fixes

- **input-number:** 修复展示值不正确的问题 ([#9312](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9312)) ([7a2d3b6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7a2d3b6f97bf80f2f517626f5e02625c4488be80))
- **select,tree-select,cascader:** 已选项文本超出时展示省略号 ([#9316](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9316)) ([30672d7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/30672d7978f0ca4b24ec04c196c967b69e614525))
- **table:** 内部滚动元素增加 `cdkScrollable` 指令 ([#9308](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9308)) ([8cb4113](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8cb411332b90b55bab3ec742c455e3aaaf4618d7))

## 20.1.1

`2025-08-05`

### Bug Fixes

- **badge:** 导出 `NzBadgeStatusType` 类型 ([#9298](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9298)) ([91b1ad7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/91b1ad7af23eda253c21530e2a01a5ac9f7c62a8))
- **layout:** 修复代码示例问题 ([#9303](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9303)) ([9a37ef8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9a37ef8325522ee200462b75e13a72f403ec4bef))

## 20.1.0

`2025-07-21`

### Features

- 新增 [llms.txt](https://ng.ant.design/llms.txt) 和 [llms-full.txt](https://ng.ant.design/llms-full.txt) ([#9281](https://github.com/NG-ZORRO/ng-zorro-antd/pull/9281)) ([165b963](https://github.com/NG-ZORRO/ng-zorro-antd/commit/165b96372e737a6dceac9404bded06041d286e2a))
- **float-button:** 新增 `nzPlacement` 属性自定义弹出位置 ([#9267](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9267)) ([9dc19f3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9dc19f35c9f4d9de0c6fc1f2b58c97f2aded95c1))
- **input-number:** 支持输入的数字带 `,` ([#9256](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9256)) ([7567bd8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7567bd87a7862b52c12e152b9ce0c395b5e18ff0))
- **input:** 一次性密码框支持通过键盘控制光标位置 ([#9268](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9268)) ([da97b02](https://github.com/NG-ZORRO/ng-zorro-antd/commit/da97b02a82361e23c77f14bec76add77f6c39302))
- **popconfirm:** 取消按钮支持设置 `nzDanger` 属性 ([#9270](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9270)) ([f94cb31](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f94cb318b05b01d1560ddfe3a5bfb226f23a83b4))
- **space:** 支持通过数组形式设置 `nzSize` ([#9289](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9289)) ([8809885](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8809885be2b268e38c8ba04f57f46803e92e0c28))
- **schematics:** 对齐 Angular 20 更新的风格指南 ([#9295](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9295)) ([b5f607b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b5f607b874ed150fb1858eb81b19c3cc67478f37))

### Bug Fixes

- **core:** 避免使用 `setAttribute` 设置 `style` ([#9292](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9292)) ([12d58bd](https://github.com/NG-ZORRO/ng-zorro-antd/commit/12d58bde7cb8d762405728825d6261fe5fc663b8))
- **input-number:** ngModel 的值可为 `undefined` ([#9269](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9269)) ([4c5666a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4c5666a90f477703dcda96ec135a6eea99d11105))
- **tooltip:** 重命名 `ToolTip` 为 `Tooltip` ([#9285](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9285)) ([2ebef97](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2ebef970cb7cd2855ee725b89ab8dfef9e6e35d6))
- **schematics:** 支持迁移 `ToolTip` 到 `Tooltip` ([#9294](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9294)) ([add21f7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/add21f71d92645be9f1c7684c2f213a6864f5891))

## 20.0.0

`2025-07-01`

### Features

- **cascader,date-picker,input-number,input,select,time-picker,tree-select:** 新增 `nzVariant` 属性设置变体 ([#9131](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9131)) ([b342bb4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b342bb464eb544a2e3fda8723cac7e550828b3f2))
- **popover:** 新增 `nzPopoverTitleContext` 和 `nzPopoverContentContext` 属性 ([#9126](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9126)) ([df3ead9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/df3ead9af8368eb7e2374744f01cecd5ccc21440))
- **select:** 新增 `nzOnClear` 事件回调 ([#9188](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9188)) ([e047ac2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e047ac249b16b547525a0ca4d13beeef620f44c4))
- **avatar:** 支持设置原生 `<img>` 的 `loading` 和 `fetchpriority` 属性 ([#7347](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7347)) ([ff8419f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ff8419f6614bdac8bc3c778e470da08b679889d0))
- **popconfirm:** 新增 `nzOkButtonProps` 和 `nzCancelButtonProps` ([#9245](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9245)) ([22e2a9f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/22e2a9fb148fd875c76fb339c6582d92aef62791))
- **tree-select:** 支持以 innerHTML 渲染已选项的 title ([#9259](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9259)) ([8066f7b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8066f7bb082c95652a2e158a01e55382992fe8c6))

### Bug Fixes

- **flex:** 修复 `NzAlign` 类型 ([#9151](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9151)) ([b271c19](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b271c19076ead71fabbe5b224072cfea975d801d))
- **segmented:** 接受 ng control 的禁用状态 ([#9166](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9166)) ([134cd59](https://github.com/NG-ZORRO/ng-zorro-antd/commit/134cd5976220d51179118491a4b4b2e4d7cf761c))
- **space:** 紧凑模式下只有一个子元素时的 border-radius 不正确 ([#9165](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9165)) ([d2f4541](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d2f4541a9ae01d6ea8705faf2bc4b96bf34b6945))
- **tabs:** 修复 tab focus 时不正确的滚动行为 ([#9186](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9186)) ([4f658e0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4f658e0834e99ea2be0ffd4ead2dd041ec88fb83))
- **schematics:** 修复重复执行 `ng add` 时的问题 ([#9171](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9171)) ([d0a9748](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d0a974848c0e31ad41ba69a5af60c002a7b251cd))
- **water-mark:** 修复 ssr 模式的兼容问题 ([#9250](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9250)) ([a70a682](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a70a682c8aa4d073bb150abd4b69104fbe21e2ed))
- **icon:** 在 animation frame 上增加渲染防抖 ([#8579](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8579)) ([c0709d1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c0709d1e01d80969a48634fe8194dbfd49f6192f))

### Code Refactoring

- **core:** 移除对 animation frame 的 polyfill ([#9243](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9243)) ([272237a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/272237a7a33d150ac9c0f6965df37a678221b074))
- 从基于 `constructor` 的依赖注入模式迁移到 `inject`

### ⚠ BREAKING CHANGES

- **core:** 移除对 animation frame 的 polyfill
  - 重命名 `cancelRequestAnimationFrame` 为 `cancelAnimationFrame`
  - 重命名 `reqAnimFrame` 为 `requestAnimationFrame`
- **tabs:** 废弃 `NzTabsetComponent` 并重命名为 `NzTabsComponent`，废弃 `nz-tabset` 选择器并重命名为 `nz-tabs`
- **table:** 移除对 material 组件的兼容

* **popconfirm:** 废弃 `nzOkDisabled` 和 `nzOkDanger`，请使用 `nzOkButtonProps` 代替

移除以下在过去的版本中标记为废弃的 API:

| Module                       | API                                                      |
| ---------------------------- | -------------------------------------------------------- |
| `ng-zorro-antd/button`       | `NzButtonGroupComponent`                                 |
| `ng-zorro-antd/core/form`    | `NzFormPatchModule`                                      |
| `ng-zorro-antd/checkbox`     | `NzCheckBoxOptionInterface`                              |
| `ng-zorro-antd/input`        | `NzInputGroupComponent#nzCompact`                        |
| `ng-zorro-antd/message`      | `NzMessageModule`                                        |
| `ng-zorro-antd/notification` | `NzNotificationModule`<br/>`NzNotificationServiceModule` |

组件的 `exportAs` 属性命名统一采用小驼峰 `camelCase` 且以 `nz` 开头，并移除一些内部组件的 `exportAs` 属性。变化如下：

| Component                | Original               | Current                |
| ------------------------ | ---------------------- | ---------------------- |
| `calendar-footer`        | `calendarFooter`       | -                      |
| `date-helper`            | `dateHelper`           | -                      |
| `date-range-popup`       | `dateRangePopup`       | -                      |
| `date-table`             | `dateTable`            | -                      |
| `decade-helper`          | `decadeHelper`         | -                      |
| `decade-table`           | `decadeTable`          | -                      |
| `month-helper`           | `monthHelper`          | -                      |
| `month-table`            | `monthTable`           | -                      |
| `quarter-helper`         | `quarterHelper`        | -                      |
| `quarter-table`          | `quarterTable`         | -                      |
| `year-helper`            | `yearHelper`           | -                      |
| `year-table`             | `yearTable`            | -                      |
| `inner-popup`            | `innerPopup`           | -                      |
| `nz-color-block`         | `NzColorBlock`         | `nzColorBlock`         |
| `nz-color-format`        | `NzColorFormat`        | `nzColorFormat`        |
| `nz-color-picker`        | `NzColorPicker`        | `nzColorPicker`        |
| `nz-model-close`         | `NzModalCloseBuiltin`  | `nzModalCloseBuiltin`  |
| `nz-model-footer`        | `NzModalFooterBuiltin` | `nzModalFooterBuiltin` |
| `nz-model-title`         | `NzModalTitleBuiltin`  | `nzModalTitleBuiltin`  |
| `nz-tree-drop-indicator` | `NzTreeDropIndicator`  | `nzTreeDropIndicator`  |
| `nz-water-mark`          | `NzWaterMark`          | `nzWaterMark`          |
| `nz-tabs`                | `nzTabset`             | `nzTabs`               |

### Deprecations

在 v20 中，以下 API 被标记为 **deprecated**，并将在下一个主要版本中移除。 请参考相关文档以获取更好的替代方案。

| Module                         | API                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `ng-zorro-antd/autocomplete`   | `NZ_AUTOCOMPLETE_VALUE_ACCESSOR` <br /> `getNzAutocompleteMissingPanelError` |
| `ng-zorro-antd/button`         | `NzButtonGroupComponent`                                                     |
| `ng-zorro-antd/core/highlight` | `NzHighlightModule`                                                          |
| `ng-zorro-antd/core/form`      | `NzFormPatchModule`                                                          |
| `ng-zorro-antd/checkbox`       | `NzCheckBoxOptionInterface`                                                  |
| `ng-zorro-antd/input`          | `NzInputGroupComponent#nzCompact`                                            |
| `ng-zorro-antd/mention`        | `NZ_MENTION_TRIGGER_ACCESSOR`                                                |
| `ng-zorro-antd/message`        | `NzMessageModule`                                                            |
| `ng-zorro-antd/notification`   | `NzNotificationModule`<br/>`NzNotificationServiceModule`                     |
| `ng-zorro-antd/tabs`           | `NzTabsetComponent`                                                          |

## 19.3.1

`2025-05-29`

### Bug Fixes

- **cascader:** ngModel 值在选项中不存在时无法更新值 ([#9124](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9124)) ([689fc72](https://github.com/NG-ZORRO/ng-zorro-antd/commit/689fc72e5c8175c830f995155daf1d7d4c318c25))
- **date-picker:** `nzFormat` 改变时更新 input 元素的值 ([#9129](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9129)) ([f4c4e05](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f4c4e05264dd3109a0c45018886603ddd9c45aa2))
- **tabs:** 修复首次加载页面时 `nzLinkRouter` 不生效的问题 ([#9130](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9130)) ([925a6a5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/925a6a54dd477b687b3dd0b836c32cb17e6d8a0f))

## 19.3.0

`2025-05-23`

### Features

- **avatar:** 支持通过 ng-content 自定义图标 ([#9090](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9090)) ([89d0767](https://github.com/NG-ZORRO/ng-zorro-antd/commit/89d076775b542996c46e48d2fb6f49c5981be40b))
- **input-number:** 新增 Output 属性 `nzBlur` 和 `nzFocus` ([#9098](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9098)) ([1b1a013](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1b1a0130df4a86fb2abd42d95213d880fd0b14d7))
- **tabs:** 附加内容支持 start 和 end 两种位置 ([#9097](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9097)) ([2500821](https://github.com/NG-ZORRO/ng-zorro-antd/commit/250082160770d7f24404bbed86af5df96b9f3e53))
- **transfer:** 支持键入 `Shift` 后多选 ([#9092](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9092)) ([b78b99f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b78b99f9f4cec6298cffc915b8ab86f708dccddf))

### Bug Fixes

- **i18n:** 更新 `es_ES` 国际化文案 ([#9127](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9127)) ([0aadfdf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0aadfdf39682bd779eabae57e02596fd0f730624))
- **segmented:** 修复初始化时发射不必要的值更新事件 ([#9125](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9125)) ([fb0635b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fb0635b0dc2fed0f28d60248b60b0ecd5e3294d4))
- **tabs:** 修复首次加载页面时 `nzLinkRouter` 不生效的问题 ([#9118](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9118)) ([0f7f94d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0f7f94dab24175b28f34720f5c98e7dc9a2c6c88))

### Performance Improvements

- **transfer:** 使用 item.key 跟踪数据条目 ([#9123](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9123)) ([adb91e4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/adb91e4ba0cbcfc72cccb26a66580fa19dc9c8aa))

## 19.2.2

`2025-04-25`

### Bug Fixes

- **select:** 多选模式下，限制粘贴后的选项数不超过 `nzMaxMultipleCount` ([#9080](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9080)) ([3714840](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3714840a8a72d4d7809a2cac339dd3891052225d))
- **input-number:** 修复 `NG0600` 错误 ([#9106](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9106)) ([9f5b525](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9f5b525e5eb5e50ed4f93ed15b6831d7db3483ee))
- **checkbox:** 修复 `NG0600` 错误 ([#9105](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9105)) ([61b6886](https://github.com/NG-ZORRO/ng-zorro-antd/commit/61b68861a6215e40bd29e14d2fe2bc02ce112ce0))
- **checkbox:** 修正 `nzOptions` 的类型定义 ([#9099](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9099)) ([7be2fe5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7be2fe5412aa00b9178dcae49f202b21a1b7e9e8))

## 19.2.1

`2025-03-29`

### Bug Fixes

- **select:** 修复 `@internal` 注释导致 select-arrow 组件在编译时未导出 ([#9074](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9074)) ([c9b2dd9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c9b2dd96db78ff257137b7a2cba79bbf70f64d3e))

## 19.2.0

`2025-03-28`

### Features

- **splitter:** 新增 `splitter` 组件 ([#8987](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8987)) ([9b3f62e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9b3f62e088f3d0953f236910df00175edf07e26e))
- **page-header:** 无路由历史时隐藏回退按钮 ([#9041](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9041)) ([bb48232](https://github.com/NG-ZORRO/ng-zorro-antd/commit/bb482328637829b91443075dddaaaef74b85cda8))

### Documentation

- **tabs:** 新增使用 CDK `DragDropModule` 实现可拖拽页签的[示例](https://ng.ant.design/components/tabs/zh#components-tabs-demo-card-draggable)

### Bug Fixes

- **input-number:** 输入数字以 0 结尾时视作输入进行中 ([#9051](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9051)) ([2a0c2e0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2a0c2e08bcec7577558bf2578adf7710a5235a38))
- **segmented:** 修复 FormControl 第一次更新时不生效 ([#9039](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9039)) ([33fe53d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/33fe53de16bbafd234fa369f677355349d24860a))
- **select:** 默认模式下禁用 `nzMaxMultipleCount` 属性 ([#9068](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9068)) ([dcf8a5d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/dcf8a5d35785d5a4b282719601c0b226e67543bc))
- **select:** 多选模式下 ngModel 值变化时更新是否达到 `nzMaxMultipleCount` 的状态 ([#9056](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9056)) ([d7031da](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d7031dada3f24cf9c7e48a2eb09678d44caaf9b1))
- **space:** 修复 rtl 模式下 nzSpaceItem 的行内边距 ([#7801](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7801)) ([2d9ff5f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2d9ff5f0735afc4f4ae03e9f85ae4a8062c21f1a))
- **tabs:** tabs 改变时更新活动的路由联动页签 ([#7649](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7649)) ([1f07121](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1f07121c3c8521036b011a6f71e1859f70cfe429))
- **tree-select:** 修复虚拟滚动下选项无法水平滚动 ([#9045](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9045)) ([e70cae3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e70cae3c7cbd47c82d575a49e1dc6a31faa5912d))

## 19.1.0

`2025-02-21`

### Features

- **check-list:** 新增 `CheckList` 组件 ([#8969](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8969)) ([4cd298b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4cd298bfdce3c96e47c91e689fbad16c36d72b60))
- **message,notification:** 内容为模板时支持通过 `nzData` 传入数据 ([#9001](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9001)) ([5157470](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5157470dd7d890703e4b3a8db9909891da4932c0))
- **popover,popconfirm,tooltip:** 支持空格分割的字符串作为 `overlayClassName` ([#8972](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8972)) ([3fcec91](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3fcec916b81a284fc8934846aab26d5b8ce99a1b))
- **popover:** 支持通过 `nzPopoverOverlayClickable` 禁止点击蒙层关闭面板 ([#8878](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8878)) ([5898da7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5898da718f2568cdb2a6dcc63b6e7e18ccb217aa))

### Bug Fixes

- **input-number,checkbox:** 接受来自 control 的禁用状态变化 ([#8979](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8979)) ([2d8968d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2d8968d4709aee858634274d22196ecbbfbe8764))
- **input-number:** 修复一系列输入事件问题，详见 ([#8989](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8989)) ([6d8d915](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d8d91521a6d4315b6a01fc173e3ed8df8bdecf0))
- **tree-select:** 修复判断多个实例条件错误 ([#9008](https://github.com/NG-ZORRO/ng-zorro-antd/issues/9008)) ([5006ea6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5006ea695430c3c0f127f04c3a9bcf6dfd6c1a29))

### Code Refactoring

- 重构为 ECMAScript 标准类成员 ([#8718](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8718)) ([f1d8d92](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f1d8d926b48a798489f54d4f3da6eec0f90f9955))
- 启用 `isolatedModules` 编译选项 ([#8970](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8970)) ([0d42aa7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0d42aa7d4605c881c242e245b8127629e9657e39))

现在你可以在项目中使用 `isolatedModules` 编译选项。

## 19.0.2

`2025-01-10`

### Bug Fixes

- **auto-complete:** 点击聚焦的输入框时应弹出浮层 ([#8900](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8900)) ([79cc2f8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/79cc2f830133dfe0ee99eaabdb7b5b5f1eca2e02))
- **progress:** 修复 `NG0956` 错误 ([#8962](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8962)) ([c4d2f81](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c4d2f81f125feca0ce5ad90e12997875b4465230))
- **transfer:** 修复 body 样式异常 ([#8960](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8960)) ([a3546a9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a3546a9032dcc8fbbd72088e4a431e83b99b32f1))

## 19.0.1

`2025-01-03`

### Bug Fixes

- **date-picker:** 原生 title 属性遵循 `nzFormat` 格式 ([#8744](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8744)) ([1b7ab5a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1b7ab5adb5af783e3a6a47ffc4916961993f4d6f))
- **i18n:** 更新 `zh_TW` 国际化文案 ([#8950](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8950)) ([9607e11](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9607e1161244b441badb2c37093c4f44a2d63695))
- **input-number:** 修复 `NG0600` 错误 ([#8955](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8955)) ([8d6135e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8d6135e65a6aa716678b9485e3e7790182d160b1))
- **table:** 修复水合节点不匹配问题 ([#8948](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8948)) ([0a73deb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0a73deb053d2d9ab8d8194038355fad898b60759))

## 19.0.0

`2024-12-06`

### Bug Fixes

- **autocomplete:** 修复 CSP 问题 ([#8875](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8875)) ([30c25f0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/30c25f0201130ccb00c8d2ba2e709763d7bcfd6e))
- **avatar:** 修复 overlay 中尺寸计算问题 ([#8754](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8754)) ([3a5ba37](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3a5ba37de6553c5973ac1741a250dff957ca7ec5))
- **card:** 移除 `nzBorderless` input 属性 ([#8741](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8741)) ([22ce17c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/22ce17c8a4bb7345cf026fd570bc8d3984722815))
- **carousel:** 修复 rtl 模式下轮播切换顺序问题 ([#8770](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8770)) ([0202a19](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0202a191b3259e3dc454272b53feb3687a32cf0a))
- **cascader:** 取消选择时收起子选项列 ([#8866](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8866)) ([5fec53e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5fec53e597d50a26a1083bb1e726af885ba807ae))
- **drawer:** 打开时清除之前 focus 的元素 ([#8893](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8893)) ([4498af0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4498af0f1a8c700099e82f4027bec30086f6d29a))
- **i18n:** 更新 `vi_VN` 国际化文案 ([#8894](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8894)) ([f08ad1c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f08ad1cb0728d19655c8143658e6a44f8843cb4a))
- **tree-view:** 修复 `nzTreeNodePadding` 在虚拟滚动中不生效问题 ([#8920](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8920)) ([82b660a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/82b660ac55539e9cb2c39b399884f8bec4d028d4))

### Code Refactoring

- 取消支持渲染 HTML 字符串 ([#8831](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8831)) ([5fae01a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5fae01ad4120841390f7ebb6267a043774ea2266))
- 移除 `ngClass` and `ngStyle` ([#8895](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8895)) ([c3ab3ba](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c3ab3ba6ad50dc4a8f23b43872b3f235ee316f4c))
- **image:** 移除废弃的 `FADE_CLASS_NAME_MAP` 和 `IMAGE_PREVIEW_MASK_CLASS_NAME` ([#8912](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8912)) ([65223d9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/65223d9a595e78f8c73347c5d1b12a807389c434))
- **transfer,tree,tree-select** 相关 Output 属性中的 `CheckBox` 重命名为 `Checkbox` ([#8934](https://github.com/NG-ZORRO/ng-zorro-antd/pull/8934)) ([c76433d5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c76433d5533f6d5c0467ee99c61877a0ec4d35ac))

### Features

- **cascader:** 支持多选 ([#8903](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8903)) ([e5dfb49](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e5dfb495dc4f9e5493e425aeab3802a13a0f5e28))
- **cascader:** 支持 `nzPlacement` 自定义浮层弹出位置 ([#8935](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8935)) ([6fbd22c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6fbd22c5b38b78cc991bb61446acbea635f30797))
- **checkbox:** 重新设计 `nz-checkbox-group` 组件，支持自定义布局 ([#8932](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8932)) ([489e0de](https://github.com/NG-ZORRO/ng-zorro-antd/commit/489e0defbfeeb03c29562d139614451575f8ed8d))
- **divider:** 新增 `nzVariant` 选项 ([#8827](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8827)) ([2c63c87](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2c63c87f557e2400224566342a0185d212055004))
- **float-button:** 新增 float-button 组件 ([#7884](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7884)) ([dab4d66](https://github.com/NG-ZORRO/ng-zorro-antd/commit/dab4d669b3ef746d1761fbb2199c1b0ae704cda5))
- **icon:** 新增 `nz-icon` selector ([#8778](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8778)) ([1406241](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1406241f2e636bb3bf11515b0ad68cbe0535d5e1))
- **image:** 支持通过 `esc` 按键关闭预览 ([#8809](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8809)) ([d587615](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d587615c7dd8d911af06551181f1bffb6eb67149))
- **input:** 新增一次性密码框组件 ([#8715](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8715)) ([cdbaf4d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cdbaf4de291f380cfcfdf6788d24da3e344175a9))
- **menu:** 新增 `nzTriggerSubMenuAction` 支持点击触发子菜单 ([#8461](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8461)) ([860df87](https://github.com/NG-ZORRO/ng-zorro-antd/commit/860df87a1be62f462ac3ea136d53948ccd69213a))
- **qrcode:** 新增 `nzStatusRender` 支持自定义状态渲染 ([#8714](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8714)) ([6f36d75](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6f36d75741e301bc3e7634a93c106c48a02c0a1b))
- **segmented:** 重新设计 segmented 组件 ([#8753](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8753)) ([4dc866c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4dc866cb2fcc7afb4cc309f433c216d1b7cba2e1))
- **space:** 新增 `nz-space-compact` 组件 ([#8755](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8755)) ([b9c511d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b9c511db0b1b28521e23148a6fce5b1f169f99a2))
- **table:** 支持在全局配置中设置 `nzSortDirections` ([#6613](https://github.com/NG-ZORRO/ng-zorro-antd/issues/6613)) ([#8721](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8721)) ([eb1fdc5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/eb1fdc5037d9122a237e317e5b93857deb51e5d5))
- **transfer:** 新增 `nzOneWay` 属性支持单向样式 ([#8717](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8717)) ([99fd4de](https://github.com/NG-ZORRO/ng-zorro-antd/commit/99fd4de95b2a5a44a2837af38d31ddcabf0a60bf))
- **input-number:** 重新设计 input-number 组件 ([#8901](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8901)) ([df55d88](https://github.com/NG-ZORRO/ng-zorro-antd/commit/df55d8882c9f36bc6a0cd8a4d752e03070658ff7))
- **schematics:** 支持 v19 ng update 迁移 ([#8911](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8911)) ([1a20de2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1a20de223bc6e214b54f741f42ed8260611b9b67))

### BREAKING CHANGES

- **All**
  - `nzClass` / `nzStyle` 属性不再支持下列值：
    - `Set()`： 使用数组代替
    - 键分隔的多个类名或样式：使用空格分隔的多个键代替
  - 移除一些组件内部支持渲染 HTML 字符串的功能，因为这是非良好的模式。message，notification，modal 组件除外，因为这些组件可以通过 service 方式创建，渲染 html 字符串的用例会比较多。
  - 使用标准装饰器重写 `@WithConfig`。如果在库中使用了 `@WithConfig`，请在 `tsconfig.json` 中关闭 `experimentalDecorators` 选项
  - 组件内部写法从 `[nz-icon]` 迁移到新的 `nz-icon` 标签。如果在 CSS 中使用了 `[nz-icon]` 选择器来选择**组件内部**的图标，请使用为 `nz-icon` 替代

- **input-number:** 重新设计 input-number 组件，使其更加简单灵活

  现在为新的 input-number 添加前缀或后缀的写法如下，不再需要使用 `nz-input-number-group` 与 `ng-template`：

  ```html
  <!-- Custom handler icons -->
  <nz-input-number>
    <nz-icon nzInputNumberUpIcon />
    <nz-icon nzInputNumberDownIcon />
  </nz-input-number>

  <!-- With affixes -->
  <nz-input-number>
    <span nzInputPrefix>Prefix</span>
    <span nzInputSuffix>Suffix</span>
  </nz-input-number>

  <!-- With addons -->
  <nz-input-number>
    <span nzInputAddonBefore>Before</span>
    <span nzInputAddonAfter>After</span>
  </nz-input-number>
  ```

  旧的 input-number 组件被标记为 **deprecated**，其入口已更改为 `ng-zorro-antd/input-number-legacy`。
  `NzInputNumberComponent` 更名为 `NzInputNumberLegacyComponent`，`NzInputNumberModule` 更名为 `NzInputNumberLegacyModule`。

  不用担心，`ng update ng-zorro-antd` 会自动迁移你的代码。

- **cascader:** `ngModel` 取消支持 `NzCascaderOption[]` 类型

  旧版本中，在表单中为 Cascader 组件赋值为 `NzCascaderOption[]` 类型时，Cascader 组件会根据提供的 `nzValueProperty` 映射成实际的值并写入，例如：

  ```ts
  @Component({
    template: `<nz-cascader [nzOptions]="options" [ngModel]="value"></nz-cascader>`
  })
  export class ExampleComponent {
    value = [{ label: 'NG ZORRO', value: 'ng-zorro-antd' }];
  }
  ```

  此时 Cascader 组件输出的值将为 `'ng-zorro-antd'`。这就导致输入与输出的值不一致，可能存在潜在的数据问题。

  在 v19 中，我们将移除该特性，如果您已经在代码中运用了该特性，请考虑增加一个 `map` 方法将其映射到实际的值。

- **checkbox** Redesign the checkbox group component.
  - 移除 `NzCheckBoxOptionInterface['checked]` 字段，另外 `NzCheckBoxOptionInterface` 被标记为弃用，请使用 `NzCheckboxOption` 替代
  - `nz-checkbox-group`: `ngModel` 类型从 `NzCheckBoxOptionInterface[]` 改为选项值的类型 `NzCheckboxOption['value'][]`

- **card:** 移除冗余的 `nzBorderless` 属性，使用 `nzBordered` 替代
- **image:** 移除废弃的 `FADE_CLASS_NAME_MAP` 和 `IMAGE_PREVIEW_MASK_CLASS_NAME`
- **pipes:** 移除废弃的 `NzSafeNullPipe`
- **segmented:** 重新设计 segmented 组件
  - `ngModel` 的值从索引值 `index` 改为选项值
  - `nzValueChange` 发出值的类型从 `number` 改为选项值的类型 （`string | number`）
  - 移除 `nzLabelTemplate`， 使用 `nz-segmented-item` 指令替代
- **space:** `NzSpaceComponent` 的` exportAs` 属性重命名为标准 `nzSpace`
- **transfer:** 属性 `nzTreeCheckBoxChange` 重命名为 `nzTreeCheckboxChange`
- **tree,tree-select:** 属性 `nzCheckBoxChange` 重命名为 `nzCheckboxChange`

### Deprecations

在 v19 中，以下 API 被标记为 **deprecated**，并将在下一个主要版本中移除。 请参考相关文档以获取更好的替代方案。

| Module                              | API                                                      |
| ----------------------------------- | -------------------------------------------------------- |
| `ng-zorro-antd/button`              | `NzButtonGroupComponent`                                 |
| `ng-zorro-antd/core/form`           | `NzFormPatchModule`                                      |
| `ng-zorro-antd/checkbox`            | `NzCheckboxWrapperComponent`                             |
| `ng-zorro-antd/input`               | `NzInputGroupComponent#nzCompact`                        |
| `ng-zorro-antd/input-number-legacy` | `*`                                                      |
| `ng-zorro-antd/message`             | `NzMessageModule`                                        |
| `ng-zorro-antd/notification`        | `NzNotificationModule`<br/>`NzNotificationServiceModule` |

## 18.2.1

`2024-11-15`

### Bug Fixes

- **anchor:** 修复 `nzTitle` 使用 TemplateRef 时 `a` 标签 title 内容异常 ([#8864](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8864)) ([41f6609](https://github.com/NG-ZORRO/ng-zorro-antd/commit/41f66095fdaee05d8bfdae13e8ec18a63cee1f2c))
- **color-picker:** 修复 CSP 问题 ([#8874](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8874)) ([0264da9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0264da98babca9f14a2c69ccb019944aa4e9f88f))
- **image:** 修复 CSP 问题 ([#8876](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8876)) ([63c8953](https://github.com/NG-ZORRO/ng-zorro-antd/commit/63c895329a78575654994b607fa822f5735166f4))
- **select:** 修复 CSP 问题 ([#8873](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8873)) ([9431d0d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9431d0d9e54c76271f7dc13c9833c29bf4e7dc13))
- **transfer:** 修复取消全选未触发 `nzSelectChange` 事件 ([#8872](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8872)) ([5ff9821](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5ff98216002da5c9fc23a9d9c8bd4d3b68495d51))
- **qrcode:** 加载稳定后移除事件监听器 ([#8861](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8861)) ([40d466d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/40d466dab751c51b8cecb97dc974a1d17a7692e6))
- **watermark:** 加载稳定后移除事件监听器 ([#8862](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8862)) ([decd477](https://github.com/NG-ZORRO/ng-zorro-antd/commit/decd4772bdbfeb1a1397c2b597882503ca5685ad))

## 18.2.0

`2024-11-07`

### Bug Fixes

- **i18n:** 添加国际化文案 `nb_NO` ([#8712](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8712)) ([8c9bcd1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8c9bcd18867fca3778d42b844034a4d3370ebe3b))
- **i18n:** 添加国际化文案 `hu_HU` ([#8769](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8769)) ([9e21ae8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9e21ae8c3c771ff3bce98a11c37f5c81c62f3402))
- **badge:** 修复组件中的 NG0955 警告 ([#8858](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8858)) ([cc52555](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cc5255587edae6731d38f39786c701679c50020b))
- **select:** 修复多选模式下和 switch 一起使用时，引发初始化时 switch 组件大小闪烁 ([#8851](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8851)) ([d28876c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d28876cdae5bb1b4df3fda66ebdf6248e43f5a36))
- **carousel:** 修复 rtl 模式下轮播图切换异常 ([#8705](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8705)) ([85f23a1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/85f23a1b768151a35637c054c7bf42cbf656268e))
- **drawer:** 导航关闭时发射 `nzVisibleChange` 事件 ([#8850](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8850)) ([29827df](https://github.com/NG-ZORRO/ng-zorro-antd/commit/29827dfe2346badc5178da71884bb4c3264a695d))
- **modal,drawer:** 修复弹出容器中滚动异常 ([#8804](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8804)) ([ed7951d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ed7951d2e95707c93e993dbb744382e6c9c7dee8))
- **modal:** 修复 `nzMask` 为 `false` 时遮罩被渲染 ([#8798](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8798)) ([f2f04fe](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f2f04fe8971b23aba9ec5807414afe5ab6f27fc7))
- **transfer:** 正确更新穿梭按钮的禁用状态 ([#8824](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8824)) ([195ad26](https://github.com/NG-ZORRO/ng-zorro-antd/commit/195ad260a8259129517ee18a208853b9e32c132d))

### Features

- **datepicker:** 新增改变模式或日期的回调 `nzOnPanelChange` ([#8685](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8685)) ([6462a47](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6462a47538a4c7f00f180d82dc3567379277e4b3))
- **tabs:** 新增 `destroyInactiveTabPane` 支持销毁非活动状态的 tab ([#8845](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8845)) ([0de6d62](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0de6d627cb9105d97b1aca827b1f89a8f3bdcec9))

## 18.1.1

`2024-08-20`

### Bug Fixes

- 修复 [@angular/compiler-cli#56945](https://github.com/angular/angular/issues/56945) 导致的 ngtypecheck reference 问题 ([#8699](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8699)) ([8e459c1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8e459c192cf5c4b1903a744c0548df800aa64bfc))
- **date-picker:** 修复重新渲染时的 NG0956 警告 ([#8658](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8658)) ([70a0817](https://github.com/NG-ZORRO/ng-zorro-antd/commit/70a0817cd8db49234726f160d9c2ae36f5c650b7))
- **grid:** 修复示例中的 NG0955 警告 ([#8679](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8679)) ([6414c92](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6414c924cdb013c0ffb96436dd89354e275fa544))
- **tree-select:** 修改值时清空选中节点 ([#8693](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8693)) ([91927bc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/91927bcede24a89ffc5ec4c814503547c86ad09e))

## 18.1.0

`2024-07-25`

### Bug Fixes

- **cascader:** `compositionstart` 事件触发时隐藏 placeholder ([#8641](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8641)) ([17b0ea3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/17b0ea362021a458c18204f73c34c08695300e2a))
- **i18n:** 更新 `pt_BR` 国际化文案 ([#7790](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7790)) ([6fc1c78](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6fc1c78b4ca0d37bf5eb6e9e52f0fd150ca5855d))
- **i18n:** 更新 `fr_BE`, `fr_CA`, `fr_FR`, `lv_LV` 国际化文案 ([#8614](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8614)) ([9b69410](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9b69410ce8f84fbd65e2f0dc627189403888d8f1))
- **schematics:** 修复模板中 `RouterLink` 引入缺失问题 ([#8621](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8621)) ([032a0c2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/032a0c2384434fc042674a60b005a5a479f6626a))
- **transfer:** 修复选项全部禁用后全选按钮仍可点击 ([#8633](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8633)) ([75d8c7b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/75d8c7b93310cd54677ac75f470b2967ebd092cb))

### Features

- **breadcrumb:** 新增 `nzRouteFn` 以格式化面包屑路由 ([#6313](https://github.com/NG-ZORRO/ng-zorro-antd/issues/6313)) ([6d805c4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d805c44073297ea17742d43066c6b95e4af5ffe))
- **i18n:** 添加国际化文案 `en_AU` ([#7919](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7919)) ([c4e6c8d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c4e6c8df3fe48ced3097f0f1347ddbbfde3fda9c))
- **icon:** 新增 `provideNzIcons` 和 `provideNzIconsPatch` API ([#8650](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8650)) ([b22672d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b22672db7cbce362b14a3dad1ff3b3c45abed27f))
- **popconfirm:** 新增支持 `nzPopconfirmTitleContext` 上下文 ([#7989](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7989)) ([6d27073](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d27073a52a96d17d8625a9d5d7b820984aa5000))
- **table:** 新增支持 `nzSummary` 总结栏 ([#8639](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8639)) ([20bb5b2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/20bb5b24c7d01d87f0d50c37248ddd862d9bf341))
- **table:** 总结栏支持 `nzFixed` 固定 ([#8642](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8642)) ([bef12e6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/bef12e6218c53028f8907f2e917945ddc8283db5))
- **tree-select:** `nzNotFoundContent` 支持 TemplateRef 类型 ([#8638](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8638)) ([13e8a45](https://github.com/NG-ZORRO/ng-zorro-antd/commit/13e8a452c4a96f78d6cf900830ba4b585ed36735))

## 18.0.1

`2024-06-27`

### Bug Fixes

- **graph:** 修复 [@for](https://angular.dev/guide/templates/control-flow#for-block---repeaters) track 表达式异常 ([#8587](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8587)) ([7687ff2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7687ff2c907ee5ab262ee08240bc932b6112b1ae))
- **icon:** 修复 [@for](https://angular.dev/guide/templates/control-flow#for-block---repeaters) track 表达式异常 ([#8588](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8588)) ([8a27bab](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8a27babf30f7726113fed5511bfbd0067c0bbd37))
- **table:** 修复 [@for](https://angular.dev/guide/templates/control-flow#for-block---repeaters) track 表达式异常 ([#8593](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8593)) ([b275063](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b2750630a0da3f415931cdf9ba6e6a618dd5d329))
- **pagination:** 修复 [@for](https://angular.dev/guide/templates/control-flow#for-block---repeaters) track 表达式异常 ([#8586](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8586)) ([6bb95c0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6bb95c0905de9da1493590da2c6f76cc1b2a23bc))
- **i18n:** 更新 `de_DE` 国际化文案 ([#8605](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8605)) ([8d75378](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8d75378ea612a0ab91f03ec1a709f88c2d22af21))
- **i18n:** 更新 `fa_IR` 国际化文案 ([#8597](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8597)) ([9c6e4bf](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9c6e4bf6b65810b0f659a366d34b54528d55cc0f))
- **table:** 修复固定表头下渲染内容缺失问题 ([#8574](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8574)) ([6cff80e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6cff80e90788ce0b84b232a0fb67516b795c88b0))

## 18.0.0

`2024-06-06`

### ⚠ BREAKING CHANGES

- **collapse:** `nzExpandIconPosition` 类型从 `left` | `right` 变更为 `start` | `end` ([#8561](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8561)) ([3ad5674](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3ad56749b0c8222b37444f27f81942fba4bc53e3))
- Less 中不再使用 inline JavaScript ([#8552](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8552)) ([7e873c8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7e873c863a1c8e9c053f64aca86bf9c7c9a11a21))

使用 antd 提供的 Less 函数时不再需要用 ~\`\` 包裹，例如：

```diff
- color(~`colorPalette('@{primary-color}', 5)`)
+ color(colorPalette('@{primary-color}', 5))
```

受影响的函数包括：`colorEasing`，`colorPalette`，`tinycolor`

### Bug Fixes

- **cascader,select,time-picker,tooltip,tree-select:** 修复在 shadow DOM 中获取 `EventTarget` 异常问题 ([#7853](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7853)) ([843b703](https://github.com/NG-ZORRO/ng-zorro-antd/commit/843b7035225df3d3a635a5ef8926d1e80f10ae18))
- **tooltip:** 修复箭头颜色未被自定义颜色覆盖问题 ([#8555](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8555)) ([92c586b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/92c586b8f5e5fc0ec0e4cb2cc10b73a699b1555a))
- **upload:** 仅在 firefox 浏览器中阻止拖拽事件 ([#8551](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8551)) ([c6e7bd7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c6e7bd7682a776a7ad3f34b589c9c473430e6baa))
- **rate:** 修复 `nzAllowHalf` 为 `false` 时展示半星 ([#8536](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8536)) ([7742fe3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7742fe30b718aa19f2988f6354d982d439ad2c7b))

### Features

- **date-picker:** 支持季度选择 ([#8478](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8478)) ([3513889](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3513889367ef468b9e792698f85bb6b890edec86)), closes [#7818](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7818) [#7380](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7380)
- **qrcode:** 新增已扫描状态 ([#8447](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8447)) ([0be6178](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0be617854d1493a342c9354ce1156fcf323acc97))
- **rate:** 鼠标离开时触发 `nzOnHoverChange` 事件 ([#8448](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8448)) ([38dcc31](https://github.com/NG-ZORRO/ng-zorro-antd/commit/38dcc3196c62369cd8061a9ead8ab20752e56a66))
- **statistic:** 新增加载中状态 ([#8537](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8537)) ([21c8b62](https://github.com/NG-ZORRO/ng-zorro-antd/commit/21c8b621f15d642c391253ca91c3b124227ca2d9))
- **table:** 支持设置空数据时内部滚动的高度 ([#8457](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8457)) ([724d841](https://github.com/NG-ZORRO/ng-zorro-antd/commit/724d841ebd88a329c59e2cfeee3f9625393c8372))

## 17.4.1

`2024-05-24`

### Bug Fixes

- **card:** 使用 `skeleton` 代替 `card-loading-content` ([#8528](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8528)) ([a36ebd3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a36ebd329d042dad19733543ce96f459e4cc09d3))
- **color-picker:** 避免两次 `nzOnChange` 事件 ([#8530](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8530)) ([5dea059](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5dea059202947caf5ef86f802f08ba14a0867288))
- **list:** 静态查询列表项操作模板 ([#8527](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8527)) ([85301e0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/85301e0267593457560c5cdcc7fb09ed38944d45))
- **popconfirm:** icon 样式丢失 ([#8511](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8511)) ([4f1f9bb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4f1f9bba03f38d9ef4ee57380d61e5ca4188648c))
- **tooltip,popover,popconfirm:** SSR 引入的异常 ([#8512](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8512)) ([5009ec0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5009ec0b3a6ff770186681bd4eb61ec662d9896e))

### Features

- **popconfirm:** popconfirm 确认按钮支持禁用 ([#8542](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8542)) ([8c247db](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8c247dbda2b633d522c53113456600315192a792))

### Performance Improvements

- **back-top:** 删除多余的 `changeDetectorRef` ([c1e39e7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c1e39e7bbc1f863c3a1d26a9cc9cc359b4054dc5))
- **qr-code:** 提高背景绘制效率 ([#8543](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8543)) ([db09bf7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/db09bf73e45d03817c89bba97e1f340cc09ed5d0))

## 17.4.0

`2024-04-19`

### Bug Fixes

- **autocomplete:** 移除 `NgZone` 依赖 ([#8462](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8462)) ([24bb1bc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/24bb1bc5959c0e617090f0459c39db00fd4e2d9a))
- **button:** 补充 `ant-btn-default` Class ([#8501](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8501)) ([1588199](https://github.com/NG-ZORRO/ng-zorro-antd/commit/15881996f0a9b1e93b0c81843132ba5d7651e528))
- **calendar:** 修复年份下拉框数据更新异常问题 ([#8286](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8286)) ([ee68a2c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ee68a2c90370a6e3a599fe9f914af20117d2faa6))
- **date-picker:** 移除内联样式 ([#8458](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8458)) ([e6b83eb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e6b83eb1881ece341b68f9048e9d3e5ea438ba19))
- **drawer:** 移除内联样式 ([#8065](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8065)) ([5e89441](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5e89441c26a7df50d0feed746d5595cde2589a7a))
- **graph:** 修复箭头渲染异常问题 ([#8493](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8493)) ([342841c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/342841ceafddb1b74f55e31bfa9ca3e7734e842e))
- **graph:** 移除 `NgZone` 依赖 ([#8460](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8460)) ([a4ec21a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a4ec21a684b5c96a64bd66670c270533926252bb))
- **icon:** 补充 SwapOutline 图标 ([#8433](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8433)) ([f1a4050](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f1a405042f84fbc96ed0587ea2e748dc7d468719))
- **image:** 修复 rtl 模式下预览切换按钮位置异常 ([#8468](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8468)) ([886138d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/886138d630965b9a0a89d1727f76fed81c6f9528))
- **list:** 移除 `NgZone` 依赖 ([#8439](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8439)) ([1ec0e76](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1ec0e7672eaba0890b145c706fcc0a75cb5c47f8))
- **notification:** 修复 `nzMaxStack` 初始值问题 ([#8451](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8451)) ([2c09162](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2c0916265c00cdc026a55b3ab9d829c5e207cf31))
- **pagination:** `nz-pagination-item` 支持可访问名称 ([#8476](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8476)) ([47ee143](https://github.com/NG-ZORRO/ng-zorro-antd/commit/47ee14325910c154f1541ee2d5e97539ba9a4e52))
- **slider:** 修复垂直模式下标度刻记样式异常 ([#8494](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8494)) ([9bcce6c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9bcce6c969c0bef7bdf4526407b2dfc56b7ff660))
- **tag:** 修复无边框样式异常 ([#8495](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8495)) ([b35e6d6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b35e6d6ba2422eb2c4725b2029a2f9c60720b697)), closes [#8492](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8492)
- **typography:** 移除 `NgZone` 依赖 ([#8440](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8440)) ([af7fb5d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af7fb5d27254d26a284faaaa5b812b105f539e3f))
- **upload:** 移除内联样式 ([#8064](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8064)) ([1ac84a8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1ac84a8428fe644362e0f733c9a151fa848cedbf))

### Features

- **modal:** 遮罩层支持响应每次点击 ([#8429](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8429)) ([31b90fa](https://github.com/NG-ZORRO/ng-zorro-antd/commit/31b90fa52232abe7b090f60797d4335329677c4c))
- **notification:** 调整弹出顺序 ([#8450](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8450)) ([742f14a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/742f14a93472772cbdd96ce89797dc4120c55330))
- **select:** 支持在全局配置中设置 `nzOptionHeightPx` ([#8504](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8504)) ([4efc5ab](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4efc5ab38f74ce07a769f57453b0da375c17ce5c)), closes [#8503](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8503)
- **skeleton:** 支持正方形骨架按钮 ([#8481](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8481)) ([af1483a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/af1483a9be544bd41b8f2a4a4c8027425f22b925))

## 17.3.0

`2024-03-11`

### Bug Fixes

- **doc:** 更新 monaco editor 参考链接 ([#8393](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8393)) ([fdfc816](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fdfc816e72938fce47bbdfe274de00ad4e89b242))
- **docs:** 修复部分文档问题 ([#8383](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8383)) ([407e76a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/407e76a21afb4e1677fc73e89df69b26789da2fd))
- **select:** 修复缩放页面时 `nzScrollToBottom` 未触发问题 ([#8355](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8355)) ([bb0468e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/bb0468e9e95c7c00efd2a5655d0266ae1ce17368))
- **avatar:** 修复部分场景无法正确缩放问题 ([#8365](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8365)) ([e7b1fa0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e7b1fa0d36b173934bda10f796efa0c6e17d66e5))
- **carousel:** 修复调整大小时不适应新的大小问题 ([#8374](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8374)) ([6e1decb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6e1decbc7507b07dbb28897f53c6cbcc6ca2eaa6))
- **cdk:** `zIndex` 设置问题 ([#8373](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8373)) ([b932d65](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b932d65a546f0b2729249713fdaad41fefebb602))
- **i18n:** 添加国际化文案 ([#8426](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8426)) ([d575c53](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d575c53371f34053a7cd2b6a020a3da1005b708a))
- **i18n:** 添加国际化文案 `ja_JP` ([#8290](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8290)) ([662b730](https://github.com/NG-ZORRO/ng-zorro-antd/commit/662b73049f8ed8ae70caea573e809016607a795a))
- **i18n:** 添加国际化文案 `vi_VN` ([#8295](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8295)) ([987a799](https://github.com/NG-ZORRO/ng-zorro-antd/commit/987a799ab1ca5bfdcef162d322423b65fb64dfe6))
- **tabs:** 修复小屏幕下 `tab` 定位样式丢失问题 ([#8372](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8372)) ([a0b08be](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a0b08be73a77c0a0967f5a301fe8c7ebbfca103c))
- **tabs:** 修复光标样式 ([#8386](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8386)) ([3dc1579](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3dc1579805f1a867689160fede25fd005983ddf1))

### Features

- 优化 schematics ([#8411](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8411)) ([921f1c1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/921f1c18266ead602c2e2c627a171608507807d4))
- **anchor:** 支持水平锚点 ([#8342](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8342)) ([9cc44f8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9cc44f8bdb55fbf2fcf4c8ce4da4fab1120245dc))
- **calendar:** 支持自定义 header ([#8418](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8418)) ([ec7ec35](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ec7ec35573fc46ba01af1368087b5de0b13ab7c7))
- **color-picker:** 转为内置 `color-picker` 组件 ([#8428](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8428)) ([534fe62](https://github.com/NG-ZORRO/ng-zorro-antd/commit/534fe6277287dd64730546d3d4cc0f1be90a211a))
- **drawer:** `nzContent` 类型为组件时返回 `componentRef` ([#8339](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8339)) ([f71162b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f71162bbbb30c7b362774b2bc170a0ffd1c0dcf7))
- **image:** 支持水平和垂直翻转 ([#8168](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8168)) ([e856515](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e856515888102b5a3583a2223372263a4bff1c50))
- **image:** 支持鼠标滚动缩放 ([#8180](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8180)) ([4235c29](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4235c293c0abf889bba0bc31d2ba18cf5d41b51d))
- **modal:** 支持拖拽 ([#8419](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8419)) ([ce33294](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ce332947c49e7e6dd02d9bb80eb2fe3f7beab3af))
- **modal:** `nzContent` 返回 `componentRef` 对象 ([#8389](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8389)) ([e53000e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e53000e8b52972cc73070a8781d276dc26ebca0b))
- **segmented:** 支持仅图标展示 ([#8368](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8368)) ([e8dea7a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e8dea7a83e6f98e2486c4e3f894f86b646025c1c))
- **select:** 支持多选最大值设置 ([#8371](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8371)) ([18b898e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/18b898e8c5201c6785e5060850d3597601c39401))

## 17.2.0

`2024-01-29`

### Bug Fixes

- **table:** 修复 `nz-table-inner-scroll` 未正确 import 问题 ([#8328](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8328)) ([936317e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/936317e6702e790f5f8827e074fe12fd55fbf0f3))
- **tree-select:** 修复中文搜索异常问题 ([#8324](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8324)) ([aacd62b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/aacd62b0beeac35b18829ae4e382626b655c7e05))
- 修复 pipeline 依赖报错问题 ([#8367](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8367)) ([6024bcc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6024bcc7a9453976d0023fe7b455dc452ced8bd4))

### Features

- **color-picker:** 支持 `standalone` ([#8316](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8316)) ([b050474](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b05047433311fe60ee82d100467c896f2167d925))
- **tag:** 支持无边框模式 ([#8320](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8320)) ([e428083](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e428083537c8c25d463980749f63b1b8ab129057))
- **timeline:** 支持自定义颜色 ([#8335](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8335)) ([66a88db](https://github.com/NG-ZORRO/ng-zorro-antd/commit/66a88dbbb1cdd26ee9411de2394fd2231a2807f0))

## 17.1.0

`2023-12-17`

### Bug Fixes

- **calendar:** 修复单选按钮样式问题 ([#8298](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8298)) ([996e141](https://github.com/NG-ZORRO/ng-zorro-antd/commit/996e141042470e487d915d38477ad51928d3e2a0))
- **core:** 隐藏构建时 cron 警告信息 ([#8277](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8277)) ([138d666](https://github.com/NG-ZORRO/ng-zorro-antd/commit/138d666e0527dba2f3f5ac43b05ce4810fffe9f7))
- **cron-expression:** 输出类型错误 ([#8189](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8189)) ([ad02381](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ad02381cfc4643b191caab7e056fd1a93086a45e)), closes [#8188](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8188)
- **select:** `nzAutoClear` 设置 true 时自动清理输入 ([#8167](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8167)) ([fefcb68](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fefcb68dc9831eb2208746b3fe44346f80f8202f))
- **tabs:** 修复 `aria` 错误值 ([#8237](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8237)) ([d9a2d27](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d9a2d27be30e9bfc635d8ac3d0e31538f6092b1c))
- **tooltip:** 修复箭头颜色未更新问题 ([#8192](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8192)) ([bc344ed](https://github.com/NG-ZORRO/ng-zorro-antd/commit/bc344edc3dca8cdf777bf986130eeae5c3543f63))

### Features

- **alert:** 支持 `standalone` ([#8182](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8182)) ([167bed0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/167bed0350400a4a69f727c62237953b71831f26))
- **anchor:** 支持 `standalone` ([#8185](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8185)) ([03cda21](https://github.com/NG-ZORRO/ng-zorro-antd/commit/03cda216f2d0f1b31e365d6cb30a309309cbc868))
- **autocomplete:** 支持 `standalone` ([#8193](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8193)) ([548e842](https://github.com/NG-ZORRO/ng-zorro-antd/commit/548e842c00d74fc4f8a8c9b69587bc14fdd9aecf))
- **avatar:** 支持 `standalone` ([#8194](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8194)) ([4e2cb74](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4e2cb748b1c13ba1176b93f547fda10a188fec95))
- **back-top:** 支持 `standalone` ([#8195](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8195)) ([db5d5f4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/db5d5f4d02531665e2a88dc114545ab225e61673))
- **badge:** 支持 `standalone` ([#8201](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8201)) ([3d1427f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3d1427f60f450c9193669a39ef632017fa33c4f6))
- **breadcrumb:** 支持 `standalone` ([#8202](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8202)) ([165f171](https://github.com/NG-ZORRO/ng-zorro-antd/commit/165f171dd51cff29ac3e02f046bf2966c4ad9aa0))
- **button:** 支持 `standalone` ([#8275](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8275)) ([3c09507](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3c09507c2c50f67e4f500c4f08a15617ae8e42bc))
- **calendar:** 支持 `standalone` ([#8274](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8274)) ([80d68a3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/80d68a31d65dd1d5505a1b96f3e02e6ea45e000b))
- **card:** 支持 `standalone` ([#8273](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8273)) ([0902a4b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0902a4b2b3c3ad0a8bf1740c67bf94194212af7c))
- **carousel:** 支持 `standalone` ([#8272](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8272)) ([e4244fb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e4244fb7891eed2f21253e922317eae3b8469a3a))
- **cascader:** 支持 `standalone` ([#8271](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8271)) ([3ab6e5b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3ab6e5bafbb007a5929f347fb81ca83761e4e074))
- **cdk:** 支持 `standalone` ([#8270](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8270)) ([d66bcba](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d66bcbad09552c3f86401948710d417bb39fd68f))
- **checkbox:** 支持 `standalone` ([#8269](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8269)) ([1491fb3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1491fb3523ab4cd4b4ff498d37669dd9407e1638))
- **code-editor:** 支持 `standalone` ([#8268](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8268)) ([24547c6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/24547c61858d0656a71c943a67395cffdfa05881))
- **collapse:** 支持 `standalone` ([#8267](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8267)) ([dc43fa5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/dc43fa5c189d8b6d09f661e52e10e955d873c264))
- **color-picker:** 禁用 alpha ([#8178](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8178)) ([0bebd6a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0bebd6a696cc29c179758951f706fd276a1dae89))
- **comment:** 支持 `standalone` ([#8266](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8266)) ([5af11ea](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5af11ea0232c90d74607c9e4a9ffb053d0f0950c))
- **core:** `no-animation` 支持 `standalone` ([#8257](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8257)) ([de579bc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/de579bca2112bd9691429eee6144c09bb16d3b2b))
- **core:** 支持 `standalone` ([#8265](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8265)) ([c51e8da](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c51e8daf1ba09646cf7c043756fd14274483c641))
- **cron-expression:** 支持 `standalone` ([#8264](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8264)) ([ae6ceeb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ae6ceeb560f86ead21d6c9ce9a53f435c52f9944))
- **date-picker:** 支持 `standalone` ([#8263](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8263)) ([ac48fba](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ac48fba4c6e591db03e41ab427b317c1868f8071))
- **description:** 支持 `standalone` ([#8262](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8262)) ([128f4c0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/128f4c0055fd1150520509e1fa6bddbc74c65b85))
- **divider:** 支持 `standalone` ([#8258](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8258)) ([3a7cd50](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3a7cd50e092ad712b66243fa5c2c582f169e658c))
- **drawer:** 支持 `standalone` ([#8256](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8256)) ([2fbe4c0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2fbe4c0eb221f833fbb0d0801ce546a3c0300555))
- **dropdown:** 支持 `standalone` [#8254](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8254) ([#8255](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8255)) ([c5df26f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c5df26f2ba94f00d80b66c24bf98b09e5f162081))
- **empty:** 支持 `standalone` ([#8254](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8254)) ([15636d2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/15636d2c530f294e3b217e4150be70a5f050bccf))
- **experimental-image:** 支持 `standalone` ([#8253](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8253)) ([7325781](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7325781367998543680af043bd19b911c3ac67e7))
- **flex:** 新增 `flex` 组件 ([#8145](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8145)) ([f8fedfc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f8fedfc88957a449de2a9960605d3528848f9caa))
- **form:** 支持 `standalone` ([#8252](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8252)) ([e742e39](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e742e399e2e870f7079f183f800d0d2023b8447d))
- **graph:** 支持 `standalone` ([#8251](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8251)) ([d2f1d30](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d2f1d30fe7925205b79d7da4462a33a496fd94bf))
- **grid:** 支持 `standalone` ([#8250](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8250)) ([208652c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/208652c1ffd98ef8ea8e52b69d9376aaafeb390a))
- **i18n:** 支持 `standalone` ([#8249](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8249)) ([a91cac7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a91cac7e1bbd4379b9498d705a9b6fa1a00e4cd8))
- **icon:** 支持 `standalone` ([#8248](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8248)) ([b0dbfbc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b0dbfbca5452b54ed7c8c4c0b6d1aa2ae0512a34))
- **image:** 支持 `standalone` ([#8200](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8200)) ([63b8777](https://github.com/NG-ZORRO/ng-zorro-antd/commit/63b8777645fe93f587e7b09c5ea9d6efbd497b87))
- **input-number:** 支持 `standalone` ([#8246](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8246)) ([6210fa0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6210fa0b571dd3d0a6b1069bcddd4ad44c3d6104))
- **input:** 支持 `standalone` ([#8247](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8247)) ([0a7028c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0a7028c27c2018039b771cdfccd8cc0654e2a97a))
- **layout:** 支持 `standalone` ([#8245](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8245)) ([d21f8a1](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d21f8a10876d222160c5e60d467283562b21f087))
- **list:** 支持 `standalone` ([#8244](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8244)) ([1f3010f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1f3010fccc0c6bfe8e6b0149152794e3e2371a9a))
- **mention:** 支持 `standalone` ([#8243](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8243)) ([adc5e94](https://github.com/NG-ZORRO/ng-zorro-antd/commit/adc5e94cdd7dfc75800808a046861bc9943dd548))
- **menu:** 支持 `standalone` ([#8242](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8242)) ([4673926](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4673926a581b532470062f7cd5672a176638f111))
- **message:** 支持 `standalone` ([#8241](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8241)) ([c2120b2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c2120b2fad4b1ce30d496c75db27cf08d648ef8c))
- **modal:** 支持 `standalone` ([#8240](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8240)) ([387d664](https://github.com/NG-ZORRO/ng-zorro-antd/commit/387d66434cad9b117cf3a5f54c75bc2eeab1f69f))
- **notification:** 支持 `standalone` ([#8236](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8236)) ([686b6b0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/686b6b0d1183a15e69ba59b777d3d3078bacd1af))
- **page-header:** 支持 `standalone` ([#8235](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8235)) ([aa91486](https://github.com/NG-ZORRO/ng-zorro-antd/commit/aa91486c5ec9ffe26a2aef62800793c909e4349f))
- **pagination:** 支持 `standalone` ([#8234](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8234)) ([0f1690c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0f1690c89de63bc479653f4d3514a06f5d19a5f7))
- **pipes:** `css-unit` pipe 支持更多 ([#8260](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8260)) ([5e611e7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5e611e7d51a8cad3697a381612225b0d12879d55))
- **pipes:** 支持 `standalone` ([#8233](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8233)) ([319381a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/319381a443b7cbb64053d7d30f12d501b0221bcb))
- **pop-confirm:** 支持 `standalone` ([#8232](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8232)) ([9d656b2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9d656b2c9bde26bf4bb600ad5eff5fa0f3035804))
- **popover:** 支持 `standalone` ([#8231](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8231)) ([f7468e2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/f7468e212533d21655a7c74ab1efcf320facfc07))
- **progress:** 支持 `standalone` ([#8230](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8230)) ([7022471](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7022471052e562a72e741abf5e9b9597f6437d2c))
- **qr-code:** 支持 `standalone` ([#8228](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8228)) ([769f74c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/769f74c9323db91251c191151d48283be64781a8))
- **radio:** 支持 `standalone` ([#8227](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8227)) ([b62ac64](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b62ac6471b7038db01ebfbb9efd597eae0b8517f))
- **rate:** 支持 `standalone` ([#8226](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8226)) ([90edba6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/90edba69d11b82c5b31e91af8da34174b71c6fb8))
- **resizable:** 支持 `standalone` ([#8225](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8225)) ([ff14ed0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ff14ed0e4a5ae6562a71459e407863bd9f84a1ca))
- **result:** 支持 `standalone` ([#8224](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8224)) ([572965d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/572965d3b61045a01cb8fc14a132a5c0aa8574ec))
- **segmented:** 支持 `standalone` ([#8223](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8223)) ([86a49d2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/86a49d277b8c8e66bd310d920c43b1e801c2d31c))
- **select:** 支持 `standalone` ([#8222](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8222)) ([ed0de77](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ed0de779cfe63f1ca68b4b8dedbba40a5ad59e95))
- **skeleton:** 支持 `standalone` ([#8220](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8220)) ([a2858d3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a2858d3bb10e87e472e4f917176172f283d46352))
- **slider:** 支持 `standalone` ([#8219](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8219)) ([428c53c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/428c53c6361c5f9afe79ee147a28635c010fea4c))
- **space:** 支持 `standalone` ([#8218](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8218)) ([a84ddef](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a84ddeff5582426a3dd608cab567245898be60c7))
- **spin:** 支持 `standalone` ([#8217](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8217)) ([cd23e33](https://github.com/NG-ZORRO/ng-zorro-antd/commit/cd23e3355d1f8828d93a7d3e331f20180ada4bef))
- **statistics:** 支持 `standalone` ([#8216](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8216)) ([186ef60](https://github.com/NG-ZORRO/ng-zorro-antd/commit/186ef6049cae90e10a2c3f66186cf856f5b9abb2))
- **steps:** 支持 `standalone` ([#8215](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8215)) ([dbb6fcb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/dbb6fcb952366f200673bcec8e28097844370869))
- **switch:** 支持 `standalone` ([#8214](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8214)) ([3f6a9ed](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3f6a9ed0a04ba93b97dedcb4b5625d3b79828c32))
- **table:** 支持 `standalone` ([#8276](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8276)) ([5765ae9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5765ae93f1adf304020697fc84a1984ef54f9a1b))
- **tab:** 支持 `standalone` ([#8213](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8213)) ([69dd31a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/69dd31ac275f6251b22f7af9aef4ea78fd278adf))
- **tag:** 支持 `standalone` ([#8212](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8212)) ([15af7c8](https://github.com/NG-ZORRO/ng-zorro-antd/commit/15af7c8956ed4c8f11f637446d0285b5a52339f1))
- **time-picker:** 支持 `standalone` ([#8211](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8211)) ([641ebb2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/641ebb2d8072fa343c9275222be8c4a23f8fceb4))
- **timeline:** 支持 `standalone` ([#8210](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8210)) ([b7c6859](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b7c685913abb14133955dfc81678207ec3e64aff))
- **tooltip:** 支持 `standalone` ([#8209](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8209)) ([125768c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/125768c16f3c5030373058d120c05141208ec42c))
- **transfer:** 支持 `standalone` ([#8208](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8208)) ([960144e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/960144e5f5a076fe8c7ad56a48ba97e147bc430b))
- **tree-select:** 支持 `standalone` ([#8206](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8206)) ([64ec76a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/64ec76a2440c7befeaeb8409f84801fd8483af47))
- **tree-view:** 支持 `standalone` ([#8205](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8205)) ([d4426fc](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d4426fc6675515ddd1db54be84731d1ba44b52b8))
- **tree:** 支持 `standalone` ([#8207](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8207)) ([b9cf3b0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b9cf3b03d8c51fcfd809dd8d4424aae70ff77094))
- **typography:** 支持 `standalone` ([#8204](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8204)) ([d7e387f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d7e387fa707f3a8473225187e660459498d97ca2))
- **upload:** 支持 `standalone` ([#8203](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8203)) ([7cd08ae](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7cd08ae3b6d7ff0e252eb237a60288930f73c15d))
- **water-mark:** 支持 `standalone` ([#8197](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8197)) ([e4d6082](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e4d608274e0b56acf9b720cf519d757c660c125e)), closes [#8187](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8187)

## 17.0.1

`2023-11-20`

### Bug Fixes

- **schematics:** 修复 schematics 命令问题 ([#8176](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8176)) ([de8a6b7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/de8a6b782d16f906198d6d6ba512059b8dcb463c))

## 17.0.0

`2023-11-19`

### Bug Fixes

- **autocomplete:** 修复内部 `nz-auto-option` 的错误值 ([#7907](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7907)) ([0a312e3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0a312e3203db13cba6e4ebd6dc4c53e3c09ac206))
- **cron-expression:** 修复报错信息 ([#8114](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8114)) ([ea69790](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ea697909231753e438b2ba07d4ec15c255f3a5dc))
- **form:** 修复点击 label 聚焦元素错误问题 ([#8135](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8135)) ([b3d135f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b3d135fc512a016430426a36330c0f527234f4e4))
- **i18n:** 添加 `pl_PL` 语言 ([#7950](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7950)) ([7819426](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7819426f9ff3a110e06aa9cb47e7396edcfc18d7))
- **i18n:** 更新 `fa_IR` 语言 ([#8143](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8143)) ([4f63198](https://github.com/NG-ZORRO/ng-zorro-antd/commit/4f63198aae7441fe94de64e1740d1f2429a629c1))
- **i18n:** 更新 `fr/be/ca` 语言 ([#8137](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8137)) ([211db31](https://github.com/NG-ZORRO/ng-zorro-antd/commit/211db31202ea7b099405aecaa5273461bbc26ef4))
- **mention:** 修复表单内未完全加载问题 ([#8146](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8146)) ([9505c7c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9505c7c4aa222d36e63597b128f01ab0ba3e934a))
- **resizable:** 修复 pointer capture 问题 ([#8169](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8169)) ([a0b8a0b](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a0b8a0baba0259552a8d0e9eae442daa99027f24))
- **select:** 性能优化 ([#8159](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8159)) ([7ce50b3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7ce50b3494d01bedbfdd8413dc8ef36ef836e377))
- **slider:** 修复 step 不可点击问题 ([#7820](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7820)) ([1e1c753](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1e1c753b04e5c01cc61589d16048815ec9f4b9c5))
- **table:** 优化样式文件 ([#8044](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8044)) ([fde48f9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fde48f9c8a5e934fe32f421d627960dbeb5615ef))
- **tree-select:** 修复回显顺序问题 ([#8108](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8108)) ([eb4077d](https://github.com/NG-ZORRO/ng-zorro-antd/commit/eb4077df104743fd7ccdc44307c2dc8aa5dbbbca))
- **tree:** 修复 nzCheckBoxChange 事件未发出问题 ([#8038](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8038)) ([a9dc205](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a9dc2052930b7f6694d5933a86fc3b488b7bd786))

### Features

- **affix:** 支持 `standalone` 用法 ([#8037](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8037)) ([583883c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/583883c0623d640bbea2d04b3a76896d08a68d4c))
- **hash-code:** 新增 `HashCode` 组件 ([#8111](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8111)) ([0254ee2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0254ee2e673d8ac8cff42a2aef2933367f8b0931))
- **image:** 支持指定缩放步骤比例 ([#8163](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8163)) ([5aa4db9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5aa4db9f3b429e1f973a75f65cdd8b107586634d))
- **notification:** 支持自定义 template ([#8046](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8046)) ([9689c42](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9689c4298e57d67eb340140c8924d4743f07bd04))
- **schematics:** 支持 `standalone` 下 ng-add 命令 ([#8095](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8095)) ([c1b61f7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/c1b61f720199ebfba0f48834b2ceaf93fed148d1))
- **slider:** `nzTipFormatter` 支持 Template 类型 ([#7505](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7505)) ([7c79ab3](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7c79ab37a8c0b4bc47bf1873c167417f316c94a9))
- **table:** 添加 `nzLabel` 以在复选框中包含 `aria-label` ([#7903](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7903)) ([5834e46](https://github.com/NG-ZORRO/ng-zorro-antd/commit/5834e469291ee2a6975e4b74015468d7c1d739d2))
- **table:** 支持自定义展开图标 ([#7886](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7886)) ([1507ed0](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1507ed0e2c1e869bd45925f2335ff1c4a3570430))
- **tooltip,popover,popconfirm:** 暴露 `cdkConnectedOverlayPush` 配置 ([#8166](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8166)) ([a821c62](https://github.com/NG-ZORRO/ng-zorro-antd/commit/a821c62c5a438ff24282230376b18cd0bfdbfc19))

## 16.2.2

`2023-10-23`

### Bug Fixes

- 内置 `cdk-overlay` 样式 ([#8132](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8132)) ([3209d74](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3209d744187133e518f564bfe5a2f56ac371fc22))
- **cascader:** 兼容 rxjs v6 ([#8133](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8133)) ([54a5c76](https://github.com/NG-ZORRO/ng-zorro-antd/commit/54a5c769a061bc07e342c1f462bf27c422df44a3))
- **drawer:** `drawer` 不能打开 ([#8120](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8120)) ([24d0664](https://github.com/NG-ZORRO/ng-zorro-antd/commit/24d06640a623f3ea2fd9fa459c729a103938d7fc))

## 16.2.1

`2023-10-19`

### Bug Fixes

- `@angular/cdk/overlay-prebuilt.css` 样式报错 ([#8122](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8122)) ([42da190](https://github.com/NG-ZORRO/ng-zorro-antd/commit/42da1905a74b5a2049c045cef90d3c5cd595b8a3))
- **color-picker:** 优化 `demo` 展示 ([#8088](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8088)) ([6d03099](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d03099e40364b85276db4c0163bae32c62bad73))
- **menu:** menu title 溢出省略 ([#8055](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8055)) ([0674f78](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0674f785213ad914ad58fddc42e3083ff750f102))
- **tree-select:** 修复节点为禁用状态时，back快捷键能删除bug ([#8105](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8105)) ([07a1f5e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/07a1f5e41d82ac59c9de744a3528c23e2b871624))

### Features

- **select:** 支持自定义 `nz-option-item` 的 `attr.title` ([#8097](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8097)) ([2ee261a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2ee261ac24f7ea0501d07ad35fcdb435714ffe9b))

## 16.2.0

`2023-09-18`

### Bug Fixes

- **list:** 修复同步操作项不显示在项目中的问题 ([#7958](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7958)) ([3b6bdec](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3b6bdecef32ee4d9bb14491b617870733cfd9553))
- **tree:** 修复 `nzBeforeDrop` 拖拽样式不消失问题 ([#8015](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8015)) ([2d0b3f7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2d0b3f71490e38f8512285f81fcf3baa8f6eb4db))
- **button:** 添加 `ant-btn-icon-only` class ([#7631](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7631)) ([#7678](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7678)) ([7470ed6](https://github.com/NG-ZORRO/ng-zorro-antd/commit/7470ed66e1651d753fa43e197a4ab0d548744885))
- **cascader:** 修复自定义已选项后会出现 title undefined 问题 ([#8011](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8011)) ([10003db](https://github.com/NG-ZORRO/ng-zorro-antd/commit/10003db77b9bda21772733c41b3c503ee85d5c81)), closes [#8006](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8006)
- **core:** 修复 CSP 问题 ([#8059](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8059)) ([295b333](https://github.com/NG-ZORRO/ng-zorro-antd/commit/295b333774990a420c39ba67912598dafd2f1842))
- **cron-expression:** 清除 console 警告 ([#7926](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7926)) ([b358345](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b358345c14746501e47d7e73dffe41d32b9ab118))
- **date-picker:** 更新代码注释 ([#7991](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7991)) ([8b6b653](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8b6b653547d92a27079c27b3ef7e68df68a4f5fd))
- **i18n:** 更新国际化文案 ([#7901](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7901)) ([9bfce45](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9bfce45a37a9c50aafbcaf96a8db9450bc2c5bf1))
- **message:** 关闭后清理 DOM ([#7965](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7965)) ([71ead99](https://github.com/NG-ZORRO/ng-zorro-antd/commit/71ead99aa781e50f3c896107f5b668b9a2cea767)), closes [#7772](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7772)
- **message:** 修复 `overlay` 的 `z-index` ([#8081](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8081)) ([b1d2095](https://github.com/NG-ZORRO/ng-zorro-antd/commit/b1d20953eda23c9dcb4f74530621cf9cf1a33e45))
- **notification:** 更新操作不创建新的 `messageId` ([#8000](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8000)) ([e240264](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e240264796dfd3a8692efcb92178688b78d0b69f))
- **qrcode:** 优化 demo 样式 ([#8020](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8020)) ([078aaf9](https://github.com/NG-ZORRO/ng-zorro-antd/commit/078aaf91335d2d9fa085d06a792ddd49c17948e0))
- **table:** 自定义列移除空格 ([#8022](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8022)) ([15e244c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/15e244cc954cab1186d33006c7915f34d92e4d6d))
- **time-picker:** 修复 `modelChange` 触发两次问题 ([#7902](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7902)) ([74c13a4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/74c13a49f92a263a05a34af63f6a2b71a554078e))
- **tree-view:** 修复重复渲染问题 ([#8035](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8035)) ([68cb4b2](https://github.com/NG-ZORRO/ng-zorro-antd/commit/68cb4b2d25d3bc149e4f8e80c030a16db75959c2))
- **tree:** 移除 console ([#8019](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8019)) ([fa0312a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/fa0312a4c68b26902ca28ed974754599b17b2d8a))
- **watermark:** 修复重绘问题 ([#8012](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8012)) ([030318e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/030318e82725d7650c98bf0ec06d2b23df16d9f0))
- **showcase:** 修复 `rtl` 模式的样式问题 ([#8063](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8063)) ([d57b7da](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d57b7dac5817cb1de9de9edda2343a6089854fff))

### Features

- **core:** 支持 `provide` 使用方式 ([#7952](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7952)) ([150c6ca](https://github.com/NG-ZORRO/ng-zorro-antd/commit/150c6cab4636fa9daa1e892d27b894c6b7381b35))
- **cascader:** 支持 `observable` 加载数据 ([#8048](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8048)) ([1436f21](https://github.com/NG-ZORRO/ng-zorro-antd/commit/1436f212130041bec03d6f2d2d7f5591dff04b7a))
- **color-picker:** 支持颜色选择器组件 ([#8013](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8013)) ([8439704](https://github.com/NG-ZORRO/ng-zorro-antd/commit/843970459fdb18dfa0ddc861d02e6c21e87c12b4))
- **cron-expression:** 新增单元测试 ([#7993](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7993)) ([605e969](https://github.com/NG-ZORRO/ng-zorro-antd/commit/605e969013cf48a29f4786765cf6c6da9f10643a))
- **cron-expression:** 支持 `nzDisabled` && `nzBorderless` 属性 ([#7992](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7992)) ([6d31bde](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d31bde3ef1f43cc145d2009afcf90931e96a731))
- **dropdown:** close context menu on escape ([#7915](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7915)) ([6d0032e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d0032ededc140a017c01158ae76402a86c7b334))
- **dropdown:** 优化 `NzContextMenuService#create()` ([#7768](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7768)) ([9b3e6cb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9b3e6cba852d4a782d15311c910b747a3bbc4d02))
- **form:** 支持 `label wrap` ([#7892](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7892)) ([37391de](https://github.com/NG-ZORRO/ng-zorro-antd/commit/37391de29afdd3126dbbdcae6ca3ba2e637fd596))
- **input:** `number` 类型支持隐藏步骤 ([#8003](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8003)) ([0f3aed5](https://github.com/NG-ZORRO/ng-zorro-antd/commit/0f3aed599874e0d1c2786f2d14fec52128afbec8))
- **modal:** 移除 `nzComponentParams` 过期属性 ([#7930](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7930)) ([baab16c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/baab16c497902f0cbf2668fb061ac8d40ffd18b2))
- **qrcode:** 支持新特性 ([#8001](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8001)) ([718ba29](https://github.com/NG-ZORRO/ng-zorro-antd/commit/718ba2943c7c7e12c8526e52e8806955d3fb0504))
- **resizable:** `NzResizeEvent` 暴露 `direction` ([#7987](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7987)) ([4143473](https://github.com/NG-ZORRO/ng-zorro-antd/commit/41434734ffe839f3ed71bd19486a5f76adc20463))
- **resizable:** 支持更多鼠标类型 ([#8042](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8042)) ([e564714](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e56471423142d71ce9117707f7240c83f6fe44e5))
- **table:** 支持自定义展示列 ([#7966](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7966)) ([d26870f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d26870f9ffd3f5122e95246a24587c739b04fd8a))

### Performance Improvements

- **select:** 支持传递 `nzKey` ([#8033](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8033)) ([e94da4e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e94da4eddd663a1e7a5e9e6e0781f1a6da59f1c7))
- **select:** 移除不必要的类型 ([#7850](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7850)) ([71c2138](https://github.com/NG-ZORRO/ng-zorro-antd/commit/71c2138ce28e07539784d8fb228adf122ed13a33))
- **tabs:** 添加 `.ant-tabs-tab` 样式以减少 css 计算消耗 ([#7935](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7935)) ([#7936](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7936)) ([198644a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/198644a09ac828c4e9b208799c8be1a57cd8ce86))

## 16.1.0

`2023-07-16`

### Bug Fixes

- **list:** 修复异步节点未正确展示问题 ([#7958](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7958)) ([3b6bdec](https://github.com/NG-ZORRO/ng-zorro-antd/commit/3b6bdecef32ee4d9bb14491b617870733cfd9553))
- **tree:** 修复拖拽节点样式未正确取消问题 ([#8015](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8015)) ([2d0b3f7](https://github.com/NG-ZORRO/ng-zorro-antd/commit/2d0b3f71490e38f8512285f81fcf3baa8f6eb4db))
- **cascader:** 修复自定义项导致 title undefined 问题 ([#8011](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8011)) ([10003db](https://github.com/NG-ZORRO/ng-zorro-antd/commit/10003db77b9bda21772733c41b3c503ee85d5c81)), closes [#8006](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8006)
- **date-picker:** 更新代码注释 ([#7991](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7991)) ([8b6b653](https://github.com/NG-ZORRO/ng-zorro-antd/commit/8b6b653547d92a27079c27b3ef7e68df68a4f5fd))
- **i18n:** 更新繁体文案 ([#7901](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7901)) ([9bfce45](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9bfce45a37a9c50aafbcaf96a8db9450bc2c5bf1))
- **notification:** 更新组件不创建新的 messageId ([#8000](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8000)) ([e240264](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e240264796dfd3a8692efcb92178688b78d0b69f))
- **time-picker:** 修复 modelChange 触发多次问题 ([#7902](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7902)) ([74c13a4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/74c13a49f92a263a05a34af63f6a2b71a554078e))
- **watermark:** 修复水印组件重绘问题 ([#8012](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8012)) ([030318e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/030318e82725d7650c98bf0ec06d2b23df16d9f0))

### Features

- **cron-expression:** 新增单元测试 ([#7993](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7993)) ([605e969](https://github.com/NG-ZORRO/ng-zorro-antd/commit/605e969013cf48a29f4786765cf6c6da9f10643a))
- **cron-expression:** 支持 `nzDisabled` && `nzBorderless` 属性 ([#7992](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7992)) ([6d31bde](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d31bde3ef1f43cc145d2009afcf90931e96a731))
- **dropdown:** 支持 ESC 退出 ([#7915](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7915)) ([6d0032e](https://github.com/NG-ZORRO/ng-zorro-antd/commit/6d0032ededc140a017c01158ae76402a86c7b334))
- **dropdown:** create 返回 `EmbeddedViewRef` 对象 ([#7768](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7768)) ([9b3e6cb](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9b3e6cba852d4a782d15311c910b747a3bbc4d02))
- **form:** 支持 `nzLabelWrap` 属性控制换行 ([#7892](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7892)) ([37391de](https://github.com/NG-ZORRO/ng-zorro-antd/commit/37391de29afdd3126dbbdcae6ca3ba2e637fd596))
- **modal:** 移除废弃属性 `nzComponentParams` ([#7930](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7930)) ([baab16c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/baab16c497902f0cbf2668fb061ac8d40ffd18b2))
- **qrcode:** 支持 `nzBgColor` & `nzPadding` 优化另存为图片效果 ([#8001](https://github.com/NG-ZORRO/ng-zorro-antd/issues/8001)) ([718ba29](https://github.com/NG-ZORRO/ng-zorro-antd/commit/718ba2943c7c7e12c8526e52e8806955d3fb0504))
- **resizable:** `NzResizeEvent` 支持 `NzResizeDirection` 属性 ([#7987](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7987)) ([4143473](https://github.com/NG-ZORRO/ng-zorro-antd/commit/41434734ffe839f3ed71bd19486a5f76adc20463))
- **table:** 支持自定义展示列 ([#7966](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7966)) ([d26870f](https://github.com/NG-ZORRO/ng-zorro-antd/commit/d26870f9ffd3f5122e95246a24587c739b04fd8a))

### Performance Improvements

- **select:** 移除多余的方法参数类型 ([#7850](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7850)) ([71c2138](https://github.com/NG-ZORRO/ng-zorro-antd/commit/71c2138ce28e07539784d8fb228adf122ed13a33))
- **tabs:** 优化 css 渲染性能 ([#7935](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7935)) ([#7936](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7936)) ([198644a](https://github.com/NG-ZORRO/ng-zorro-antd/commit/198644a09ac828c4e9b208799c8be1a57cd8ce86))

## 16.0.0

`2023-05-31`

### Bug Fixes

- **date-picker:** 修复 `ng-untouched` 问题 ([#7922](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7922)) ([9ebcf72](https://github.com/NG-ZORRO/ng-zorro-antd/commit/9ebcf72bde75b735c0798bc66bb62226b7f29536))
- **date-picker:** 修复跨年选择周期显示不正确问题 ([#7923](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7923)) ([e7f9538](https://github.com/NG-ZORRO/ng-zorro-antd/commit/e7f953822133ce31d2523a48766dfe6572f95430))
- **datepicker:** 修复 `ngModel` 未更新问题 ([#7948](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7948)) ([100796c](https://github.com/NG-ZORRO/ng-zorro-antd/commit/100796c74cd75de9cebbf89cb58f4bf3cc58b746))
- **slider:** 修复首个禁用失效问题 ([#7947](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7947)) ([ad2faf4](https://github.com/NG-ZORRO/ng-zorro-antd/commit/ad2faf4c67cb6e7bc1b12646d0ceb9153a59d75c)), closes [#7943](https://github.com/NG-ZORRO/ng-zorro-antd/issues/7943)

## 历史版本

历史版本的更新记录可以在 [Github](https://github.com/NG-ZORRO/ng-zorro-antd/releases) 查看。
