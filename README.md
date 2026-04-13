## 安装使用

## node 版本 v18 及以上

## 请使用 yarn 安装依赖并运行 以免不必要的 bug 产生

- 获取代码

- 安装依赖

```
 yarn install

```

- 运行

```
yarn dev

```

- 打包

```
yarn build

```
## 搜索框尺寸 :sm="6" :xs="24"

# 時間重置 
<!-- 
 @change="timeChange($event,'date')" 
const timeChange = (e,type) => { 
  if (!e) { 
    searchForm.value[type]=[]
  }
  refresh()
} 
-->

## 下拉框重置
<!-- @change="selectChange($event,'area')"

const selectChange = (e, field) => { 
  if (e === undefined || e === null || e === '') { 
    searchForm.value[field]=99
  }
  refresh()
} -->

## 下拉框 清除  :allow-clear="true"

## 判斷是否手機端 

<!-- 
import { useDevice } from '@/utils/device'  
const { isMobile } = useDevice() 

style="overflow-y: scroll;" :style="{ height:isMobile?'100vh':'70vh'}"

:width="isMobile?'100%':'70%'"

:style="{ width:isMobile?'90%':'100%'}"
:column="isMobile?1:4"
-->

## 加keepAlive 緩存
<!-- 
    defineOptions({
      name: 'signout'
    }) 
-->

## <div style="max-height:70vh;over-hidden:auto;"></div>

## style="margin-top: 10px;color:#999;font-size:12px;"

## 按鈕統一樣式  type="primary" size="mini" shape="round"   

## 重置之前的回調方法 resetSearch

## 表格上面統計區域 #expandArea

## 搜索區域插槽 #tableSearch

## 頂部操作前置插槽 #tableBeforeButtons

## 頂部操作後置插槽 #tableAfterButtons

## 工具欄插槽 #tools

## table 插槽 #crudContent

## 列操作欄按鈕前置插槽 #operationBeforeExtend

## 列操作欄插槽 #operationCell

## 列操作欄按鈕後置插槽 #operationAfterExtend

