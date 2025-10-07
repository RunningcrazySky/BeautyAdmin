<template>
  <el-dialog
    :visible="visible"
    @update:visible="(value) => emit('update:visible', value)"
    :title="title"
    width="600px"
    :destroy-on-close="true"
    @close="handleClose"
  >
    <el-form 
      ref="formRef"
      :model="formData" 
      :rules="rules"
      label-width="100px"
      class="customer-form"
    >
      <el-form-item label="客户姓名" prop="name">
        <el-input v-model="formData.name" placeholder="请输入客户姓名" />
      </el-form-item>
      
      <el-form-item label="联系电话" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入联系电话" />
      </el-form-item>
      
      <el-form-item label="会员等级" prop="level">
        <el-select v-model="formData.level" placeholder="请选择会员等级">
          <el-option label="普通会员" value="normal" />
          <el-option label="银卡会员" value="silver" />
          <el-option label="金卡会员" value="gold" />
          <el-option label="钻石会员" value="diamond" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="邮箱地址" prop="email">
        <el-input v-model="formData.email" placeholder="请输入邮箱地址" />
      </el-form-item>
      
      <el-form-item label="备注信息" prop="remark">
        <el-input
          v-model="formData.remark"
          type="textarea"
          placeholder="请输入备注信息"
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

export default {
  name: 'CustomerFormDialog',
  emits: ['update:visible', 'save'],
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '客户信息'
    },
    customerData: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props, { emit }) {
    const formRef = ref(null);
    
    // 表单数据
    const formData = ref({
      id: '',
      name: '',
      phone: '',
      level: 'normal',
      email: '',
      remark: ''
    });
    
    // 表单验证规则
    const rules = ref({
      name: [
        { required: true, message: '请输入客户姓名', trigger: 'blur' },
        { min: 2, max: 20, message: '客户姓名长度在 2 到 20 个字符', trigger: 'blur' }
      ],
      phone: [
        { required: true, message: '请输入联系电话', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
      ],
      email: [
        { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: '请输入正确的邮箱地址', trigger: 'blur' }
      ],
      level: [
        { required: true, message: '请选择会员等级', trigger: 'change' }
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
          if (props.customerData && Object.keys(props.customerData).length > 0) {
            formData.value = { ...props.customerData };
          } else {
            formData.value = {
              id: '',
              name: '',
              phone: '',
              level: 'normal',
              email: '',
              remark: ''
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
    
    return {
      formRef,
      formData,
      rules,
      handleClose,
      handleSave
    };
  }
};
</script>

<style scoped>
.customer-form {
  margin-top: 10px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>