<template>
  <!-- 如果用户已登录，显示完整界面 -->
  <div v-if="isLoggedIn" class="app-container">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-left">
        <el-icon class="header-icon"><BrushIcon /></el-icon>
        <span class="header-title">美容后台管理系统</span>
      </div>
      <div class="header-right">
        <el-dropdown>
          <span class="header-user">
            <el-icon><UserIcon /></el-icon>
            {{ username || '管理员' }}
            <el-icon class="el-icon--right"><ArrowDownIcon /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人信息</el-dropdown-item>
              <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-header>
    
    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 左侧菜单 -->
      <el-aside class="aside" width="200px">
        <el-menu 
          :default-active="$route.path"
          class="el-menu-vertical-demo"
          router
        >
          <el-menu-item index="/">
            <el-icon><Home /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/customer-manage">
            <el-icon><UserIcon /></el-icon>
            <span>客户管理</span>
          </el-menu-item>
          <el-menu-item index="/product-manage">
            <el-icon><ShoppingCartIcon /></el-icon>
            <span>产品管理</span>
          </el-menu-item>
          <el-menu-item index="/order-manage">
            <el-icon><TicketIcon /></el-icon>
            <span>订单管理</span>
          </el-menu-item>
          <el-menu-item index="/excel-import-export">
            <el-icon><DocumentIcon /></el-icon>
            <span>数据导入导出</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <!-- 右侧内容 -->
      <el-main class="main">
        <transition name="fade" mode="out-in">
          <router-view />
        </transition>
      </el-main>
    </div>
  </div>
  
  <!-- 如果用户未登录，只显示router-view -->
  <div v-else>
    <router-view />
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import {
  HomeFilled as Home,
  User as UserIcon,
  ShoppingCart as ShoppingCartIcon,
  Ticket as TicketIcon,
  Document as DocumentIcon,
  ArrowDown as ArrowDownIcon,
  Brush as BrushIcon
} from '@element-plus/icons-vue';

export default {
  name: 'App',
  components: {
    Home,
    UserIcon,
    ShoppingCartIcon,
    TicketIcon,
    DocumentIcon,
    ArrowDownIcon,
    BrushIcon
  },
  setup() {
    const router = useRouter();
    const isLoggedIn = ref(false);
    const username = ref('');
    
    // 检查用户登录状态
    const checkLoginStatus = () => {
      const token = localStorage.getItem('token');
      const savedUsername = localStorage.getItem('username');
      
      if (token) {
        isLoggedIn.value = true;
        if (savedUsername) {
          username.value = savedUsername;
        }
      } else {
        isLoggedIn.value = false;
        username.value = '';
      }
    };
    
    // 处理退出登录
    const handleLogout = () => {
      // 清除localStorage中的token和用户名
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      
      // 更新登录状态
      isLoggedIn.value = false;
      username.value = '';
      
      // 显示退出成功消息
      ElMessage.success('退出登录成功');
      
      // 跳转到登录页面
      router.push('/login');
    };
    
    // 组件挂载时检查登录状态
    onMounted(() => {
      checkLoginStatus();
    });
    
    return {
      isLoggedIn,
      username,
      handleLogout
    };
  }
};
</script>

<style>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
}

.header-icon {
  margin-right: 10px;
  font-size: 24px;
  color: #409eff;
}

.header-title {
  font-size: 20px;
  font-weight: bold;
  color: #303133;
}

.header-right {
  display: flex;
  align-items: center;
}

.header-user {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #606266;
}

.main-content {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.aside {
  background-color: #fff;
  overflow-y: auto;
  border-right: 1px solid #e6e6e6;
}

.main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
  position: relative;
  z-index: 5;
}

/* 菜单样式覆盖 */
.el-menu-vertical-demo {
  border-right: none;
  background-color: #fff;
}

.el-menu-item {
  color: #606266;
}

.el-menu-item.is-active {
  color: #409eff;
  background-color: #ecf5ff;
  border-right: 3px solid #409eff;
}

.el-menu-item:hover {
  color: #409eff;
  background-color: #ecf5ff;
}

/* 过渡动画 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>