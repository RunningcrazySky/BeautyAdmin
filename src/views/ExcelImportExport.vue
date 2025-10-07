<template>
  <div class="excel-import-export">
    <el-card>
      <div class="card-header">
        <h2>Excel导入导出</h2>
        <div class="header-desc">
          支持批量导入导出客户、产品和订单数据
        </div>
      </div>
      
      <div class="import-export-tabs">
        <el-tabs v-model="activeTab" type="card">
          <el-tab-pane label="数据导入" name="import">
            <div class="import-section">
              <div class="import-selector">
                <el-form label-width="80px">
                  <el-form-item label="数据类型">
                    <el-select v-model="importDataType" placeholder="请选择数据类型">
                      <el-option label="客户数据" value="customer" />
                      <el-option label="产品数据" value="product" />
                      <el-option label="订单数据" value="order" />
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="import-content">
                <ExcelUploader 
                  :dataType="importDataType"
                  @uploadSuccess="handleImportSuccess"
                  @uploadError="handleImportError"
                />
              </div>
              
              <div class="import-tips">
                <el-alert title="导入提示" type="info" :closable="false">
                  <ul>
                    <li>1. 请确保Excel文件格式与模板一致</li>
                    <li>2. 支持.xlsx格式文件导入</li>
                    <li>3. 单次导入数据量建议不超过1000条</li>
                    <li>4. 导入前请先下载模板并按格式填写数据</li>
                  </ul>
                </el-alert>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="数据导出" name="export">
            <div class="export-section">
              <div class="export-selector">
                <el-form label-width="80px">
                  <el-form-item label="数据类型">
                    <el-select v-model="exportDataType" placeholder="请选择数据类型">
                      <el-option label="客户数据" value="customer" />
                      <el-option label="产品数据" value="product" />
                      <el-option label="订单数据" value="order" />
                    </el-select>
                  </el-form-item>
                  
                  <el-form-item label="导出条件">
                    <el-date-picker
                      v-model="dateRange"
                      type="daterange"
                      range-separator="至"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      format="YYYY-MM-DD"
                      value-format="YYYY-MM-DD"
                    />
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="export-actions">
                <el-button type="primary" @click="handleExportData" :disabled="!exportDataType">
                  <el-icon><Download /></el-icon>
                  导出数据
                </el-button>
                <el-button @click="handleDownloadTemplate" :disabled="!exportDataType">
                  下载模板
                </el-button>
              </div>
              
              <div class="export-tips">
                <el-alert title="导出提示" type="info" :closable="false">
                  <ul>
                    <li>1. 选择日期范围可导出指定时间内的数据</li>
                    <li>2. 不选择日期范围将导出全部数据</li>
                    <li>3. 导出文件格式为.xlsx</li>
                    <li>4. 数据量大时导出可能需要较长时间，请耐心等待</li>
                  </ul>
                </el-alert>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { Download } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import ExcelUploader from '../components/common/ExcelUploader.vue';

export default {
  name: 'ExcelImportExport',
  components: {
    Download,
    ExcelUploader
  },
  setup() {
    const activeTab = ref('import');
    const importDataType = ref('');
    const exportDataType = ref('');
    const dateRange = ref([]);
    
    // 处理导入成功
    const handleImportSuccess = (data) => {
      // 实际应用中，这里会处理导入成功的数据
      console.log('导入成功:', data);
      // 显示成功消息
      ElMessage.success(`成功导入${data.length}条数据`);
    };
    
    // 处理导入错误
    const handleImportError = (error) => {
      // 实际应用中，这里会处理导入错误
      console.error('导入失败:', error);
      // 显示错误消息
      ElMessage.error('导入失败，请检查文件格式和内容');
    };
    
    // 处理导出数据
    const handleExportData = () => {
      // 实际应用中，这里会调用API导出数据
      console.log('导出数据类型:', exportDataType.value);
      console.log('导出日期范围:', dateRange.value);
      // 显示导出消息
      ElMessage.info(`正在导出${getDataTypeName(exportDataType.value)}，请稍候...`);
      
      // 模拟导出延迟
      setTimeout(() => {
        ElMessage.success(`${getDataTypeName(exportDataType.value)}导出成功`);
      }, 1500);
    };
    
    // 处理下载模板
    const handleDownloadTemplate = () => {
      // 实际应用中，这里会下载对应的模板文件
      console.log('下载模板类型:', exportDataType.value);
      // 显示下载消息
      ElMessage.success(`正在下载${getDataTypeName(exportDataType.value)}模板`);
    };
    
    // 获取数据类型名称
    const getDataTypeName = (type) => {
      const typeMap = {
        customer: '客户数据',
        product: '产品数据',
        order: '订单数据'
      };
      return typeMap[type] || '数据';
    };
    
    return {
      activeTab,
      importDataType,
      exportDataType,
      dateRange,
      handleImportSuccess,
      handleImportError,
      handleExportData,
      handleDownloadTemplate
    };
  }
};
</script>

<style scoped>
.excel-import-export {
  padding: 0;
}

.card-header {
  margin-bottom: 20px;
}

.card-header h2 {
  font-size: 18px;
  margin: 0 0 5px 0;
  color: #303133;
}

.header-desc {
  font-size: 14px;
  color: #909399;
}

.import-export-tabs {
  margin-top: 10px;
}

.import-section,
.export-section {
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.import-selector,
.export-selector {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #ffffff;
  border-radius: 4px;
}

.import-content {
  margin-bottom: 20px;
}

.export-actions {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #ffffff;
  border-radius: 4px;
}

.export-actions .el-button {
  margin-right: 10px;
}

.import-tips,
.export-tips {
  margin-top: 20px;
}

.import-tips ul,
.export-tips ul {
  margin: 5px 0 0 0;
  padding-left: 20px;
}

.import-tips li,
.export-tips li {
  font-size: 12px;
  color: #606266;
  line-height: 1.8;
}
</style>