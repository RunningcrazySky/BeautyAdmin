# 美容后台管理系统

一个基于Vue 3和Element Plus开发的美容行业后台管理系统，包含客户管理、产品管理、订单管理以及Excel数据导入导出功能。

## 技术栈

- **前端框架**：Vue 3
- **UI组件库**：Element Plus
- **构建工具**：Webpack 5
- **Excel处理**：xlsx
- **HTTP客户端**：Axios
- **JavaScript转译**：Babel

## 功能特性

- **客户管理**：客户信息的增删改查，支持按条件筛选和搜索
- **产品管理**：产品信息的管理，包括分类、价格、库存等
- **订单管理**：订单的查看、支付、取消和完成操作
- **数据导入导出**：支持Excel格式的数据批量导入导出
- **响应式设计**：适配不同屏幕尺寸的设备

## 项目结构

```
├── public/             # 静态资源目录
│   └── index.html      # HTML入口文件
├── src/                # 源代码目录
│   ├── components/     # Vue组件
│   │   ├── HomePage.vue              # 首页组件
│   │   ├── CustomerManage.vue        # 客户管理组件
│   │   ├── ProductManage.vue         # 产品管理组件
│   │   ├── OrderManage.vue           # 订单管理组件
│   │   └── ExcelImportExport.vue     # Excel导入导出组件
│   ├── App.vue         # 根组件
│   └── main.js         # 入口文件
├── .gitignore          # Git忽略文件配置
├── babel.config.js     # Babel配置
├── package.json        # 项目配置和依赖
└── webpack.config.js   # Webpack配置
```

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

访问 http://localhost:8080 查看应用

### 构建生产版本

```bash
npm run build
```

构建后的文件将输出到 `dist` 目录

## 代码质量检查

### ESLint 代码检查

```bash
npx eslint src/ --ext .js,.vue
```

该命令将检查项目中的JavaScript和Vue文件是否符合代码规范。我们使用了ESLint 9.x版本和Vue 3的ESLint插件来确保代码质量。

### 项目检测流程

1. **代码质量检查**：使用ESLint检查代码规范
2. **构建测试**：运行构建命令确保项目能正常打包
3. **功能测试**：运行开发服务器，手动测试各功能模块

## 数据导入导出使用说明

### 数据导入
1. 在"数据导入导出"页面选择导入类型（客户数据/产品数据/订单数据）
2. 下载对应的数据模板并填写数据
3. 选择填写好的Excel文件
4. 点击"开始导入"按钮进行数据导入
5. 查看导入结果反馈

### 数据导出
1. 在"数据导入导出"页面选择导出类型（客户数据/产品数据/订单数据）
2. 可选：设置日期范围筛选条件
3. 点击"导出数据"按钮下载Excel文件

## 注意事项

- 系统使用模拟数据，实际部署时需要对接真实后端API
- 导入数据时请确保使用正确的模板格式
- 导出的Excel文件包含选定类型的所有数据（或按日期筛选后的数据）

## License

ISC