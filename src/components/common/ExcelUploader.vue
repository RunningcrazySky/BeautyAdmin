<template>
  <div class="excel-uploader">
    <div class="upload-container">
      <el-upload
        ref="uploadRef"
        :headers="uploadHeaders"
        :show-file-list="false"
        :before-upload="beforeUpload"
        :on-success="onSuccess"
        :on-error="onError"
        accept=".xlsx, .xls"
        action="#"
        :auto-upload="false"
      >
        <el-button type="primary" @click="handleUpload">选择文件</el-button>
        <span v-if="fileName" class="file-name">{{ fileName }}</span>
        <el-button 
          v-if="fileName" 
          type="text" 
          @click="handleRemoveFile"
          class="remove-btn"
        >
          移除
        </el-button>
      </el-upload>
      
      <div class="upload-btn">
        <el-button 
          type="success" 
          :loading="loading"
          :disabled="!fileName || loading"
          @click="handleSubmit"
        >
          <el-icon v-if="loading"><Loading /></el-icon>
          <span v-else><Upload /></span>
          开始导入
        </el-button>
      </div>
    </div>
    
    <div class="upload-preview" v-if="previewVisible">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>数据预览</span>
            <el-button type="text" @click="handleClosePreview">关闭</el-button>
          </div>
        </template>
        
        <div class="preview-content">
          <el-table :data="previewData.slice(0, 10)" stripe size="small">
            <el-table-column 
              v-for="(column, index) in previewColumns" 
              :key="index"
              :prop="column"
              :label="column"
              width="180"
            />
          </el-table>
          
          <div class="preview-tip">
            仅显示前10条数据，共 {{ previewData.length }} 条
          </div>
          
          <div class="preview-actions">
            <el-button @click="handleClosePreview">取消</el-button>
            <el-button type="primary" @click="confirmImport">确认导入</el-button>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { Upload, Loading } from '@element-plus/icons-vue';
import * as XLSX from 'xlsx';

export default {
  name: 'ExcelUploader',
  emits: ['uploadSuccess', 'uploadError'],
  props: {
    dataType: {
      type: String,
      default: ''
    }
  },
  setup(props, { emit }) {
    const uploadRef = ref(null);
    const fileName = ref('');
    const fileContent = ref(null);
    const loading = ref(false);
    const previewVisible = ref(false);
    const previewData = ref([]);
    const previewColumns = ref([]);
    
    // 上传请求头
    const uploadHeaders = computed(() => {
      return {
        'Content-Type': 'multipart/form-data'
      };
    });
    
    // 处理文件上传
    const handleUpload = () => {
      // 直接让el-upload组件的内部input元素触发点击事件
      if (uploadRef.value && uploadRef.value.$el) {
        const input = uploadRef.value.$el.querySelector('input[type="file"]');
        if (input) {
          input.click();
        }
      }
    };
    
    // 处理移除文件
    const handleRemoveFile = () => {
      fileName.value = '';
      fileContent.value = null;
    };
    
    // 上传前校验
    const beforeUpload = (file) => {
      // 保存文件名
      fileName.value = file.name;
      
      // 读取文件内容
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          fileContent.value = e.target.result;
          // 解析Excel文件并预览数据
          parseExcelFile(fileContent.value);
        } catch (error) {
          console.error('文件读取失败:', error);
          emit('uploadError', error);
        }
      };
      reader.onerror = (error) => {
        console.error('文件读取错误:', error);
        emit('uploadError', error);
      };
      reader.readAsArrayBuffer(file);
      
      // 阻止自动上传
      return false;
    };
    
    // 解析Excel文件
    const parseExcelFile = (data) => {
      try {
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // 转换为JSON数据
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        if (jsonData.length === 0) {
          throw new Error('Excel文件中没有数据');
        }
        
        // 获取表头列
        const columns = Object.keys(jsonData[0]);
        
        // 设置预览数据
        previewData.value = jsonData;
        previewColumns.value = columns;
        
        // 显示预览窗口
        previewVisible.value = true;
      } catch (error) {
        console.error('Excel文件解析失败:', error);
        emit('uploadError', error);
      }
    };
    
    // 处理提交
    const handleSubmit = () => {
      if (!fileName.value || !fileContent.value) {
        emit('uploadError', new Error('请先选择文件'));
        return;
      }
      
      // 解析Excel并预览数据
      parseExcelFile(fileContent.value);
    };
    
    // 确认导入
    const confirmImport = () => {
      loading.value = true;
      
      // 模拟导入请求
      setTimeout(() => {
        // 实际应用中，这里会调用API上传数据
        const transformedData = transformDataByType(previewData.value, props.dataType);
        emit('uploadSuccess', transformedData);
        
        // 重置状态
        loading.value = false;
        previewVisible.value = false;
        handleRemoveFile();
      }, 2000);
    };
    
    // 按数据类型转换数据
    const transformDataByType = (data, type) => {
      // 实际应用中，这里会根据不同的数据类型进行相应的数据转换
      return data;
    };
    
    // 处理关闭预览
    const handleClosePreview = () => {
      previewVisible.value = false;
    };
    
    // 上传成功回调
    const onSuccess = (response) => {
      // 这里不会被调用，因为我们阻止了自动上传
      console.log('上传成功:', response);
    };
    
    // 上传失败回调
    const onError = (error) => {
      console.error('上传失败:', error);
      emit('uploadError', error);
    };
    
    return {
      uploadRef,
      fileName,
      loading,
      previewVisible,
      previewData,
      previewColumns,
      uploadHeaders,
      handleUpload,
      handleRemoveFile,
      beforeUpload,
      handleSubmit,
      confirmImport,
      handleClosePreview,
      onSuccess,
      onError
    };
  }
};
</script>

<style scoped>
.excel-uploader {
  position: relative;
}

.upload-container {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background-color: #ffffff;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
}

.file-name {
  font-size: 14px;
  color: #606266;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-btn {
  color: #f56c6c;
}

.upload-btn {
  margin-top: 15px;
}

.upload-preview {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2000;
  width: 80%;
  max-width: 900px;
  max-height: 80vh;
  overflow: auto;
}

.preview-content {
  margin-top: 10px;
}

.preview-tip {
  text-align: center;
  margin: 10px 0;
  color: #909399;
  font-size: 12px;
}

.preview-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
</style>