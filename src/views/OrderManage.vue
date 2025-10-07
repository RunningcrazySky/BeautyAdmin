<template>
  <div class="order-manage">
    <el-card>
      <div class="card-header">
        <h2>订单管理</h2>
        <div class="header-actions">
          <el-button type="primary" @click="handleExport">
            <el-icon><Download /></el-icon>
            导出订单
          </el-button>
        </div>
      </div>
      
      <OrderSearchFilter 
        :orderNumber="orderNumber"
        :statusFilter="statusFilter"
        :dateRange="dateRange"
        @update:orderNumber="orderNumber = $event"
        @update:statusFilter="statusFilter = $event"
        @update:dateRange="dateRange = $event"
        @search="handleSearch"
      />
      
      <OrderTable 
        :ordersData="ordersData"
        :loading="loading"
        :totalCount="totalCount"
        :currentPage="currentPage"
        :pageSize="pageSize"
        @handleView="handleView"
        @handleCancel="handleCancel"
        @handleShip="handleShip"
        @handleComplete="handleComplete"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
    
    <!-- 订单详情弹窗 -->
    <OrderDetailDialog 
      v-model:visible="dialogVisible"
      :orderData="currentOrder"
    />
  </div>
</template>

<script>
import { ref } from 'vue';
import { Download } from '@element-plus/icons-vue';
import OrderSearchFilter from '../components/business/OrderSearchFilter.vue';
import OrderTable from '../components/business/OrderTable.vue';
import OrderDetailDialog from '../components/business/OrderDetailDialog.vue';

export default {
  name: 'OrderManage',
  components: {
    Download,
    OrderSearchFilter,
    OrderTable,
    OrderDetailDialog
  },
  setup() {
    const orderNumber = ref('');
    const statusFilter = ref('');
    const dateRange = ref([]);
    const loading = ref(false);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalCount = ref(0);
    const dialogVisible = ref(false);
    const currentOrder = ref({});
    
    // 订单状态选项
    const orderStatusOptions = [
      { label: '待付款', value: 'pending_payment' },
      { label: '待发货', value: 'pending_shipment' },
      { label: '已发货', value: 'shipped' },
      { label: '已完成', value: 'completed' },
      { label: '已取消', value: 'cancelled' }
    ];
    
    // 订单数据
    const ordersData = ref([
      {
        id: 'ORD20230515001',
        customerName: '张女士',
        customerPhone: '138****1234',
        totalAmount: 568.00,
        orderTime: '2023-05-15 10:23:45',
        status: 'completed',
        address: '上海市浦东新区张江高科技园区博云路2号',
        products: [
          { name: '玫瑰焕颜精华液', price: 298.00, quantity: 1 },
          { name: '滋润身体乳', price: 68.00, quantity: 4 }
        ],
        paymentMethod: '支付宝',
        paymentTime: '2023-05-15 10:25:30',
        shipTime: '2023-05-15 16:42:18',
        completeTime: '2023-05-18 14:30:55'
      },
      {
        id: 'ORD20230514002',
        customerName: '李先生',
        customerPhone: '159****5678',
        totalAmount: 458.00,
        orderTime: '2023-05-14 16:45:22',
        status: 'shipped',
        address: '北京市朝阳区建国路88号',
        products: [
          { name: '清新淡雅香水', price: 458.00, quantity: 1 }
        ],
        paymentMethod: '微信支付',
        paymentTime: '2023-05-14 16:46:10',
        shipTime: '2023-05-15 09:15:33'
      },
      {
        id: 'ORD20230514001',
        customerName: '王女士',
        customerPhone: '135****9012',
        totalAmount: 316.00,
        orderTime: '2023-05-14 09:18:36',
        status: 'pending_shipment',
        address: '广州市天河区天河路385号',
        products: [
          { name: '丝绒哑光口红', price: 158.00, quantity: 2 }
        ],
        paymentMethod: '支付宝',
        paymentTime: '2023-05-14 09:20:15'
      },
      {
        id: 'ORD20230513003',
        customerName: '赵先生',
        customerPhone: '186****3456',
        totalAmount: 88.00,
        orderTime: '2023-05-13 14:22:11',
        status: 'cancelled',
        address: '深圳市南山区科技园南区',
        products: [
          { name: '修护发膜', price: 88.00, quantity: 1 }
        ],
        paymentMethod: '微信支付',
        cancelTime: '2023-05-13 15:05:42'
      },
      {
        id: 'ORD20230513002',
        customerName: '陈女士',
        customerPhone: '139****7890',
        totalAmount: 226.00,
        orderTime: '2023-05-13 11:05:28',
        status: 'pending_payment',
        address: '杭州市西湖区文三路478号',
        products: [
          { name: '修护发膜', price: 88.00, quantity: 2 },
          { name: '滋润身体乳', price: 68.00, quantity: 0 }
        ],
        paymentMethod: '支付宝'
      }
    ]);
    
    // 设置总条数
    totalCount.value = ordersData.value.length;
    
    // 处理搜索
    const handleSearch = () => {
      loading.value = true;
      // 模拟搜索延迟
      setTimeout(() => {
        // 实际应用中，这里会调用API获取数据并更新totalCount
        // 为了演示，我们仍然使用完整的数据列表
        totalCount.value = ordersData.value.length;
        loading.value = false;
      }, 500);
    };
    
    // 处理查看订单详情
    const handleView = (order) => {
      currentOrder.value = { ...order };
      dialogVisible.value = true;
    };
    
    // 处理取消订单
    const handleCancel = (orderId) => {
      // 实际应用中，这里会调用API取消订单
      const index = ordersData.value.findIndex(item => item.id === orderId);
      if (index !== -1) {
        ordersData.value[index].status = 'cancelled';
        ordersData.value[index].cancelTime = new Date().toLocaleString('zh-CN');
      }
    };
    
    // 处理发货
    const handleShip = (orderId) => {
      // 实际应用中，这里会调用API发货
      const index = ordersData.value.findIndex(item => item.id === orderId);
      if (index !== -1) {
        ordersData.value[index].status = 'shipped';
        ordersData.value[index].shipTime = new Date().toLocaleString('zh-CN');
      }
    };
    
    // 处理完成订单
    const handleComplete = (orderId) => {
      // 实际应用中，这里会调用API完成订单
      const index = ordersData.value.findIndex(item => item.id === orderId);
      if (index !== -1) {
        ordersData.value[index].status = 'completed';
        ordersData.value[index].completeTime = new Date().toLocaleString('zh-CN');
      }
    };
    
    // 处理导出订单
    const handleExport = () => {
      // 实际应用中，这里会调用API导出订单数据
      alert('订单导出功能已触发');
    };
    
    // 处理分页大小变化
    const handleSizeChange = (size) => {
      pageSize.value = size;
      currentPage.value = 1;
      handleSearch();
    };
    
    // 处理当前页码变化
    const handleCurrentChange = (current) => {
      currentPage.value = current;
      handleSearch();
    };
    
    return {
      orderNumber,
      statusFilter,
      dateRange,
      loading,
      currentPage,
      pageSize,
      totalCount,
      dialogVisible,
      currentOrder,
      ordersData,
      orderStatusOptions,
      handleSearch,
      handleView,
      handleCancel,
      handleShip,
      handleComplete,
      handleExport,
      handleSizeChange,
      handleCurrentChange
    };
  }
};
</script>

<style scoped>
.order-manage {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-header h2 {
  font-size: 18px;
  margin: 0;
  color: #303133;
}

.header-actions {
  display: flex;
  gap: 10px;
}
</style>