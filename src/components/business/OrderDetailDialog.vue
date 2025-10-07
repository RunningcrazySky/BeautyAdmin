<template>
  <el-dialog
    :visible="visible"
    @update:visible="(value) => emit('update:visible', value)"
    title="订单详情"
    width="800px"
    :destroy-on-close="true"
    @close="handleClose"
  >
    <div class="order-detail">
      <!-- 订单基本信息 -->
      <div class="detail-section">
        <h3 class="section-title">订单信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <label>订单编号：</label>
            <span>{{ orderData.id }}</span>
          </div>
          <div class="info-item">
            <label>订单金额：</label>
            <span class="amount">¥{{ orderData.totalAmount?.toFixed(2) || '0.00' }}</span>
          </div>
          <div class="info-item">
            <label>下单时间：</label>
            <span>{{ orderData.orderTime }}</span>
          </div>
          <div class="info-item">
            <label>订单状态：</label>
            <el-tag :type="getStatusTagType(orderData.status)">
              {{ getStatusName(orderData.status) }}
            </el-tag>
          </div>
          <div class="info-item" v-if="orderData.paymentTime">
            <label>支付时间：</label>
            <span>{{ orderData.paymentTime }}</span>
          </div>
          <div class="info-item" v-if="orderData.shipTime">
            <label>发货时间：</label>
            <span>{{ orderData.shipTime }}</span>
          </div>
          <div class="info-item" v-if="orderData.completeTime">
            <label>完成时间：</label>
            <span>{{ orderData.completeTime }}</span>
          </div>
          <div class="info-item" v-if="orderData.cancelTime">
            <label>取消时间：</label>
            <span>{{ orderData.cancelTime }}</span>
          </div>
        </div>
      </div>
      
      <!-- 客户信息 -->
      <div class="detail-section">
        <h3 class="section-title">客户信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <label>客户姓名：</label>
            <span>{{ orderData.customerName }}</span>
          </div>
          <div class="info-item">
            <label>联系电话：</label>
            <span>{{ orderData.customerPhone }}</span>
          </div>
          <div class="info-item full-width">
            <label>收货地址：</label>
            <span>{{ orderData.address }}</span>
          </div>
        </div>
      </div>
      
      <!-- 产品列表 -->
      <div class="detail-section">
        <h3 class="section-title">产品列表</h3>
        <el-table 
          :data="orderData.products || []" 
          style="width: 100%"
          border
          size="small"
        >
          <el-table-column prop="name" label="产品名称" min-width="200" />
          <el-table-column prop="price" label="单价" width="100" align="right">
            <template #default="scope">
              ¥{{ scope.row.price.toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" width="80" align="center" />
          <el-table-column prop="price" label="小计" width="100" align="right">
            <template #default="scope">
              ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
            </template>
          </el-table-column>
        </el-table>
        
        <div class="order-summary">
          <div class="summary-item">
            <label>商品数量：</label>
            <span>{{ getTotalQuantity() }} 件</span>
          </div>
          <div class="summary-item">
            <label>实付金额：</label>
            <span class="amount">¥{{ orderData.totalAmount?.toFixed(2) || '0.00' }}</span>
          </div>
        </div>
      </div>
      
      <!-- 支付信息 -->
      <div class="detail-section" v-if="orderData.paymentMethod">
        <h3 class="section-title">支付信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <label>支付方式：</label>
            <span>{{ orderData.paymentMethod }}</span>
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { computed } from 'vue';

export default {
  name: 'OrderDetailDialog',
  emits: ['update:visible'],
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    orderData: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props, { emit }) {
    // 处理关闭弹窗
    const handleClose = () => {
      emit('update:visible', false);
    };
    
    // 获取状态名称
    const getStatusName = (status) => {
      const statusMap = {
        pending_payment: '待付款',
        pending_shipment: '待发货',
        shipped: '已发货',
        completed: '已完成',
        cancelled: '已取消'
      };
      return statusMap[status] || status;
    };
    
    // 获取状态标签类型
    const getStatusTagType = (status) => {
      const typeMap = {
        pending_payment: 'warning',
        pending_shipment: 'primary',
        shipped: 'info',
        completed: 'success',
        cancelled: 'danger'
      };
      return typeMap[status] || 'default';
    };
    
    // 获取商品总数量
    const getTotalQuantity = () => {
      if (!props.orderData.products || props.orderData.products.length === 0) {
        return 0;
      }
      return props.orderData.products.reduce((total, product) => {
        return total + (product.quantity || 0);
      }, 0);
    };
    
    return {
      handleClose,
      getStatusName,
      getStatusTagType,
      getTotalQuantity
    };
  }
};
</script>

<style scoped>
.order-detail {
  margin-top: 10px;
}

.detail-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 15px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 15px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.info-item.full-width {
  grid-column: 1 / -1;
}

.info-item label {
  color: #909399;
  font-size: 14px;
  min-width: 80px;
  text-align: right;
}

.info-item span {
  color: #303133;
  font-size: 14px;
  flex: 1;
}

.amount {
  color: #f56c6c;
  font-weight: 500;
  font-size: 16px;
}

.order-summary {
  margin-top: 15px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
  gap: 30px;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.summary-item label {
  color: #606266;
  font-size: 14px;
}

.summary-item span {
  color: #303133;
  font-size: 14px;
}
</style>