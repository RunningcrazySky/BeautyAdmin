<template>
  <div class="order-table">
    <el-table 
      :data="paginatedOrders" 
      style="width: 100%" 
      v-loading="props.loading"
      border
      stripe
    >
      <el-table-column prop="id" label="订单编号" min-width="180" />
      <el-table-column prop="customerName" label="客户姓名" width="120" />
      <el-table-column prop="customerPhone" label="联系电话" width="120" />
      <el-table-column prop="totalAmount" label="订单金额" width="120" align="right">
        <template #default="scope">
          ¥{{ scope.row.totalAmount.toFixed(2) }}
        </template>
      </el-table-column>
      <el-table-column prop="orderTime" label="下单时间" width="180" />
      <el-table-column prop="status" label="订单状态" width="100" align="center">
        <template #default="scope">
          <el-tag :type="getStatusTagType(scope.row.status)">
            {{ getStatusName(scope.row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template #default="scope">
          <el-button type="primary" link @click="handleView(scope.row)">查看</el-button>
          <template v-if="scope.row.status === 'pending_payment'">
            <el-button type="danger" link @click="handleCancel(scope.row.id)">取消</el-button>
          </template>
          <template v-else-if="scope.row.status === 'pending_shipment'">
            <el-button type="success" link @click="handleShip(scope.row.id)">发货</el-button>
            <el-button type="danger" link @click="handleCancel(scope.row.id)">取消</el-button>
          </template>
          <template v-else-if="scope.row.status === 'shipped'">
            <el-button type="primary" link @click="handleComplete(scope.row.id)">完成</el-button>
          </template>
        </template>
      </el-table-column>
    </el-table>
    
    <div class="pagination" v-if="props.totalCount > 0">
      <el-pagination
        :current-page="props.currentPage"
        :page-size="props.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="props.totalCount"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    
    <!-- 操作确认对话框 -->
    <el-dialog 
      v-model="confirmDialogVisible" 
      :title="confirmDialogTitle"
      width="400px"
      destroy-on-close
    >
      <span>{{ confirmDialogContent }}</span>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="confirmDialogVisible = false">取消</el-button>
          <el-button 
            :type="confirmDialogType"
            @click="confirmAction"
          >
            {{ confirmDialogButtonText }}
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, computed } from 'vue';

export default {
  name: 'OrderTable',
  emits: ['handleView', 'handleCancel', 'handleShip', 'handleComplete', 'size-change', 'current-change'],
  props: {
    ordersData: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    },
    totalCount: {
      type: Number,
      default: 0
    },
    currentPage: {
      type: Number,
      default: 1
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  setup(props, { emit }) {
    const confirmDialogVisible = ref(false);
    const confirmDialogTitle = ref('');
    const confirmDialogContent = ref('');
    const confirmDialogType = ref('');
    const confirmDialogButtonText = ref('');
    const currentOrderId = ref('');
    const currentAction = ref('');
    
    // 分页后的数据
    const paginatedOrders = computed(() => {
      const startIndex = (props.currentPage - 1) * props.pageSize;
      const endIndex = startIndex + props.pageSize;
      return props.ordersData.slice(startIndex, endIndex);
    });
    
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
    
    // 处理查看订单
    const handleView = (order) => {
      emit('handleView', order);
    };
    
    // 处理取消订单
    const handleCancel = (orderId) => {
      showConfirmDialog('取消订单', '确定要取消此订单吗？', 'danger', '取消订单', orderId, 'cancel');
    };
    
    // 处理发货
    const handleShip = (orderId) => {
      showConfirmDialog('发货确认', '确定要将此订单标记为已发货吗？', 'success', '标记发货', orderId, 'ship');
    };
    
    // 处理完成订单
    const handleComplete = (orderId) => {
      showConfirmDialog('完成订单', '确定要将此订单标记为已完成吗？', 'primary', '标记完成', orderId, 'complete');
    };
    
    // 显示确认对话框
    const showConfirmDialog = (title, content, type, buttonText, orderId, action) => {
      confirmDialogTitle.value = title;
      confirmDialogContent.value = content;
      confirmDialogType.value = type;
      confirmDialogButtonText.value = buttonText;
      currentOrderId.value = orderId;
      currentAction.value = action;
      confirmDialogVisible.value = true;
    };
    
    // 确认操作
    const confirmAction = () => {
      if (currentAction.value === 'cancel') {
        emit('handleCancel', currentOrderId.value);
      } else if (currentAction.value === 'ship') {
        emit('handleShip', currentOrderId.value);
      } else if (currentAction.value === 'complete') {
        emit('handleComplete', currentOrderId.value);
      }
      confirmDialogVisible.value = false;
    };
    
    // 处理分页大小变化
    const handleSizeChange = (size) => {
      emit('size-change', size);
    };
    
    // 处理当前页码变化
    const handleCurrentChange = (current) => {
      emit('current-change', current);
    };
    
    return {
      confirmDialogVisible,
      confirmDialogTitle,
      confirmDialogContent,
      confirmDialogType,
      confirmDialogButtonText,
      paginatedOrders,
      getStatusName,
      getStatusTagType,
      handleView,
      handleCancel,
      handleShip,
      handleComplete,
      confirmAction,
      handleSizeChange,
      handleCurrentChange,
      props
    };
  }
};
</script>

<style scoped>
.order-table {
  margin-top: 10px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>