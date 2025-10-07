<template>
  <div class="home-page">
    <el-card class="stat-card">
      <div class="stat-header">
        <h2>欢迎使用美容后台管理系统</h2>
        <p>当前日期：{{ currentDate }}</p>
      </div>
      
      <div class="stat-grid">
        <el-card class="stat-item">
          <div class="stat-content">
            <User class="stat-icon" />
            <div class="stat-info">
              <div class="stat-number">{{ customerCount }}</div>
              <div class="stat-label">客户总数</div>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-item">
          <div class="stat-content">
            <ShoppingCart class="stat-icon" />
            <div class="stat-info">
              <div class="stat-number">{{ productCount }}</div>
              <div class="stat-label">产品总数</div>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-item">
          <div class="stat-content">
            <Ticket class="stat-icon" />
            <div class="stat-info">
              <div class="stat-number">{{ orderCount }}</div>
              <div class="stat-label">今日订单</div>
            </div>
          </div>
        </el-card>
        
        <el-card class="stat-item">
          <div class="stat-content">
            <Money class="stat-icon" />
            <div class="stat-info">
              <div class="stat-number">¥{{ revenueToday }}</div>
              <div class="stat-label">今日收入</div>
            </div>
          </div>
        </el-card>
      </div>
      
      <div class="recent-activities">
        <h3>最近活动</h3>
        <el-timeline>
          <el-timeline-item v-for="(activity, index) in recentActivities" :key="index">
            <el-card>
              <div class="activity-title">{{ activity.title }}</div>
              <div class="activity-description">{{ activity.description }}</div>
              <div class="activity-time">{{ activity.time }}</div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { User, ShoppingCart, Ticket, Money } from '@element-plus/icons-vue';
// 将在后续步骤中创建这些组件

export default {
  name: 'HomePage',
  components: {
    User,
    ShoppingCart,
    Ticket,
    Money,

  },
  setup() {
    const customerCount = ref(1258);
    const productCount = ref(128);
    const orderCount = ref(56);
    const revenueToday = ref('12,58');
    
    const currentDate = computed(() => {
      const date = new Date();
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    });
    
    const recentActivities = ref([
      {
        title: '新客户注册',
        description: '李小姐成功注册为会员',
        time: '10:30'
      },
      {
        title: '订单完成',
        description: '订单 #ORD-2023001 已完成付款',
        time: '09:15'
      },
      {
        title: '产品上架',
        description: '新品 "玫瑰焕颜精华液" 已上架',
        time: '08:45'
      },
      {
        title: '系统维护',
        description: '系统已完成定期维护，运行正常',
        time: '07:30'
      }
    ]);
    
    // 模拟数据加载
    onMounted(() => {
      // 在实际应用中，这里会从API获取数据
    });
    
    return {
      customerCount,
      productCount,
      orderCount,
      revenueToday,
      currentDate,
      recentActivities,
      User,
      ShoppingCart,
      Ticket,
      Money
    };
  }
};
</script>

<style scoped>
.home-page {
  padding: 0;
}

.stat-card {
  height: 100%;
}

.stat-header {
  margin-bottom: 20px;
  text-align: center;
}

.stat-header h2 {
  font-size: 24px;
  margin-bottom: 10px;
  color: #303133;
}

.stat-header p {
  color: #606266;
  font-size: 14px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-item {
  height: 120px;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.stat-icon {
  font-size: 48px;  /* 增大图标尺寸 */
  margin-right: 20px;
  color: #409eff;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 36px;  /* 增大数字字体尺寸 */
  font-weight: bold;
  color: #303133;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #606266;
}

.recent-activities {
  margin-top: 30px;
}

.recent-activities h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #303133;
}

.activity-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 8px;
}

.activity-description {
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
}

.activity-time {
  font-size: 12px;
  color: #909399;
  text-align: right;
}
</style>