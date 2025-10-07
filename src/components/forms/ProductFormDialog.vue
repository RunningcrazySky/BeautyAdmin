<template>
  <el-dialog
    :visible="visible"
    @update:visible="(value) => emit('update:visible', value)"
    :title="title"
    width="700px"
    :destroy-on-close="true"
    @close="handleClose"
  >
    <el-form 
      ref="formRef"
      :model="formData" 
      :rules="rules"
      label-width="100px"
      class="product-form"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="产品名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入产品名称" />
          </el-form-item>
          
          <el-form-item label="产品分类" prop="category">
            <el-select v-model="formData.category" placeholder="请选择产品分类">
              <el-option 
                v-for="category in categories" 
                :key="category.value"
                :label="category.label"
                :value="category.value"
              />
            </el-select>
          </el-form-item>
          
          <el-form-item label="产品价格" prop="price">
            <el-input-number
              v-model="formData.price"
              placeholder="请输入产品价格"
              :min="0"
              :step="0.01"
              style="width: 100%"
            />
          </el-form-item>
          
          <el-form-item label="库存数量" prop="stock">
            <el-input-number
              v-model="formData.stock"
              placeholder="请输入库存数量"
              :min="0"
              :step="1"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        
        <el-col :span="12">
          <el-form-item label="销售数量" prop="sales">
            <el-input-number
              v-model="formData.sales"
              placeholder="请输入销售数量"
              :min="0"
              :step="1"
              style="width: 100%"
            />
          </el-form-item>
          
          <el-form-item label="产品状态" prop="status">
            <el-radio-group v-model="formData.status">
              <el-radio label="on">上架</el-radio>
              <el-radio label="off">下架</el-radio>
            </el-radio-group>
          </el-form-item>
          
          <el-form-item label="产品图片">
            <el-upload
              class="avatar-uploader"
              action="#"
              :show-file-list="false"
              :before-upload="beforeAvatarUpload"
              :on-success="handleAvatarSuccess"
              :auto-upload="false"
            >
              <img v-if="formData.imageUrl" :src="formData.imageUrl" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
            <div class="upload-tip">点击上传产品图片</div>
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-form-item label="产品描述" prop="description">
        <el-input
          v-model="formData.description"
          type="textarea"
          placeholder="请输入产品描述"
          :rows="4"
        />
      </el-form-item>
    </el-form>
    
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import { ref, watch, nextTick } from 'vue';
import { Plus } from '@element-plus/icons-vue';

export default {
  name: 'ProductFormDialog',
  emits: ['update:visible', 'save'],
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '产品信息'
    },
    productData: {
      type: Object,
      default: () => ({})
    },
    categories: {
      type: Array,
      default: () => []
    }
  },
  setup(props, { emit }) {
    const formRef = ref(null);
    
    // 表单数据
    const formData = ref({
      id: '',
      name: '',
      category: '',
      price: 0,
      stock: 0,
      sales: 0,
      status: 'on',
      description: '',
      imageUrl: ''
    });
    
    // 表单验证规则
    const rules = ref({
      name: [
        { required: true, message: '请输入产品名称', trigger: 'blur' },
        { min: 2, max: 50, message: '产品名称长度在 2 到 50 个字符', trigger: 'blur' }
      ],
      category: [
        { required: true, message: '请选择产品分类', trigger: 'change' }
      ],
      price: [
        { required: true, message: '请输入产品价格', trigger: 'blur' },
        { type: 'number', min: 0, message: '产品价格不能小于0', trigger: 'blur' }
      ],
      stock: [
        { required: true, message: '请输入库存数量', trigger: 'blur' },
        { type: 'number', min: 0, message: '库存数量不能小于0', trigger: 'blur' }
      ],
      description: [
        { max: 500, message: '产品描述长度不能超过 500 个字符', trigger: 'blur' }
      ]
    });
    
    // 监听visible变化，初始化表单数据
    watch(() => props.visible, (newValue) => {
      if (newValue) {
        nextTick(() => {
          // 重置表单
          if (formRef.value) {
            formRef.value.resetFields();
          }
          
          // 初始化表单数据
          if (props.productData && Object.keys(props.productData).length > 0) {
            formData.value = { ...props.productData };
          } else {
            formData.value = {
              id: '',
              name: '',
              category: '',
              price: 0,
              stock: 0,
              sales: 0,
              status: 'on',
              description: '',
              imageUrl: ''
            };
          }
        });
      }
    });
    
    // 处理关闭弹窗
    const handleClose = () => {
      emit('update:visible', false);
    };
    
    // 处理保存
    const handleSave = () => {
      formRef.value.validate((valid) => {
        if (valid) {
          // 触发保存事件
          emit('save', formData.value);
          
          // 关闭弹窗
          emit('update:visible', false);
        }
      });
    };
    
    // 头像上传前校验
    const beforeAvatarUpload = (file) => {
      const isJPG = file.type === 'image/jpeg' || file.type === 'image/png';
      const isLt2M = file.size / 1024 / 1024 < 2;
      
      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG/PNG 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!');
      }
      
      // 实际应用中，这里可以返回true以进行自动上传
      // 这里返回false，因为我们只想预览图片
      return false;
    };
    
    // 头像上传成功处理
    const handleAvatarSuccess = (res, file) => {
      // 实际应用中，这里会处理上传成功的图片URL
      // 这里使用一个示例URL
      formData.value.imageUrl = URL.createObjectURL(file.raw);
    };
    
    return {
      formRef,
      formData,
      rules,
      handleClose,
      handleSave,
      beforeAvatarUpload,
      handleAvatarSuccess
    };
  }
};
</script>

<style scoped>
.product-form {
  margin-top: 10px;
}

.avatar-uploader {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 120px;
  height: 120px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  overflow: hidden;
  position: relative;
}

.avatar-uploader:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
  line-height: 120px;
}

.avatar {
  width: 120px;
  height: 120px;
  display: block;
}

.upload-tip {
  margin-top: 10px;
  color: #909399;
  font-size: 12px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>