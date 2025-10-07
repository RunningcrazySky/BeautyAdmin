<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="login-card-header">
          <el-icon><UserIcon /></el-icon>
          <span>用户登录</span>
        </div>
      </template>
      <div class="login-form">
        <el-form
          ref="loginFormRef"
          :model="loginForm"
          :rules="rules"
          label-width="80px"
          class="demo-ruleForm"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="loginForm.username" placeholder="请输入用户名">
              <template #prefix>
                <el-icon><UserIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="loginForm.password" type="password" placeholder="请输入密码">
              <template #prefix>
                <el-icon><LockIcon /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <div style="display: flex; justify-content: center;">
              <el-button type="primary" @click="handleLogin" :loading="loading" style="width: 200px;">
                登录
              </el-button>
            </div>
          </el-form-item>
          <div class="login-footer">
            <el-link type="primary" @click="goToRegister">
              还没有账号？立即注册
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
import { User as UserIcon, Lock as LockIcon } from '@element-plus/icons-vue';

export default {
  name: 'LoginPage',
  components: {
    UserIcon,
    LockIcon
  },
  setup() {
    const router = useRouter();
    const loginForm = reactive({
      username: '',
      password: ''
    });
    const loading = ref(false);
    const loginFormRef = ref(null);
    
    // 表单验证规则
    const rules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur'}
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur'},
        { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur'}
      ]
    };
    
    // 处理登录
    const handleLogin = () => {
      console.log(loginForm.username);
      
      loginFormRef.value.validate((valid) => {
        if (valid) {
          loading.value = true;
          
          // 模拟登录请求
          setTimeout(() => {
            // 这里只是演示，实际应该调用API进行登录验证
            if (loginForm.username && loginForm.password) {
              // 存储token到localStorage
              localStorage.setItem('token', 'mock-token');
              localStorage.setItem('username', loginForm.username);
              
              ElMessage.success('登录成功');
              router.push('/');
            } else {
              ElMessage.error('用户名或密码错误');
            }
            loading.value = false;
          }, 1000);
        } else {
          return false;
        }
      });
    };
    
    // 跳转到注册页面
    const goToRegister = () => {
      router.push('/register');
    };
    
    return {
      loginForm,
      rules,
      loading,
      loginFormRef,
      handleLogin,
      goToRegister
    };
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.login-card-header {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
}

.login-card-header .el-icon {
  margin-right: 10px;
}

.login-form {
  padding: 20px;
}

.login-footer {
  text-align: center;
  margin-top: 10px;
}
  /* 使标签上下居中 */
  .label-center .el-form-item__label {
    display: flex;
    align-items: center;
  }
</style>