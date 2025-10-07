<template>
  <div class="register-container">
    <el-card class="register-card">
      <template #header>
        <div class="register-card-header">
          <el-icon><UserIcon /></el-icon>
          <span>用户注册</span>
        </div>
      </template>
      <div class="register-form">
        <el-form
          ref="registerFormRef"
          :model="registerForm"
          :rules="rules"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="registerForm.username" placeholder="请输入用户名">
              <template #prefix>
                <el-icon><UserIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="registerForm.password" type="password" placeholder="请输入密码">
              <template #prefix>
                <el-icon><LockIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="确认密码" prop="confirmPassword">
            <el-input v-model="registerForm.confirmPassword" type="password" placeholder="请再次输入密码">
              <template #prefix>
                <el-icon><LockIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="registerForm.email" placeholder="请输入邮箱">
              <template #prefix>
                <el-icon><MessageIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <div style="display: flex; justify-content: center;">
              <el-button type="primary" @click="handleRegister" :loading="loading" style="width: 200px;">
                注册
              </el-button>
            </div>
          </el-form-item>
          <div class="register-footer">
            <el-link type="primary" @click="goToLogin">
              已有账号？返回登录
            </el-link>
          </div>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { User as UserIcon, Lock as LockIcon, Message as MessageIcon } from '@element-plus/icons-vue';

export default {
  name: 'RegisterPage',
  components: {
    UserIcon,
    LockIcon,
    MessageIcon
  },
  setup() {
    const router = useRouter();
    const registerForm = reactive({
      username: '',
      password: '',
      confirmPassword: '',
      email: ''
    });
    const loading = ref(false);
    const registerFormRef = ref(null);
    
    // 表单验证规则
    const rules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
      ],
      confirmPassword: [
        { required: true, message: '请确认密码', trigger: 'blur' },
        {
          validator: (rule, value, callback) => {
            if (value !== registerForm.password) {
              callback(new Error('两次输入的密码不一致'));
            } else {
              callback();
            }
          },
          trigger: 'blur'
        }
      ],
      email: [
        { required: true, message: '请输入邮箱', trigger: 'blur' },
        {
          type: 'email',
          message: '请输入有效的邮箱地址',
          trigger: 'blur'
        }
      ]
    };
    
    // 处理注册
    const handleRegister = () => {
      registerFormRef.value.validate((valid) => {
        if (valid) {
          loading.value = true;
          
          // 模拟注册请求
          setTimeout(() => {
            // 这里只是演示，实际应该调用API进行注册
            // 模拟成功注册
            ElMessage.success('注册成功，请登录');
            
            // 跳转到登录页面
            router.push('/login');
            loading.value = false;
          }, 1500);
        } else {
          return false;
        }
      });
    };
    
    // 跳转到登录页面
    const goToLogin = () => {
      router.push('/login');
    };
    
    return {
      registerForm,
      rules,
      loading,
      registerFormRef,
      handleRegister,
      goToLogin
    };
  }
};
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.register-card {
  width: 450px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.register-card-header {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
}

.register-card-header .el-icon {
  margin-right: 10px;
}

.register-form {
  padding: 20px;
}

.register-footer {
  text-align: center;
  margin-top: 10px;
}
  /* 使标签上下居中 */
  .label-center .el-form-item__label {
    display: flex;
    align-items: center;
  }
</style>