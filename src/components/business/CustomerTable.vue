<template>
  <div class="customer-table">
    <el-table 
      :data="paginatedCustomers" 
      style="width: 100%" 
      v-loading="props.loading"
      border
      stripe
    >
      <el-table-column type="selection" width="55" />
      <el-table-column prop="id" label="客户ID" width="80" />
      <el-table-column prop="name" label="客户姓名" width="120" />
      <el-table-column prop="phone" label="联系电话" width="150" />
      <el-table-column prop="membershipLevel" label="会员等级" width="120" align="center">
        <template #default="scope">
          <el-tag :type="getLevelTagType(scope.row.membershipLevel)">
            {{ getLevelName(scope.row.membershipLevel) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="totalConsumption" label="消费金额" width="120" align="right">
        <template #default="scope">
          ¥{{ scope.row.totalConsumption.toFixed(2) }}
        </template>
      </el-table-column>
      <el-table-column prop="lastVisit" label="最后访问时间" width="180" />
      <el-table-column prop="registerDate" label="注册日期" width="180" />
      <el-table-column label="操作" width="200" fixed="right" align="center">
        <template #default="scope">
          <el-button type="primary" link @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="primary" link @click="handleViewOrders(scope.row)">查看订单</el-button>
          <el-button type="danger" link @click="handleDeleteConfirm(scope.row)">删除</el-button>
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
    
    <!-- 删除确认对话框 -->
    <el-dialog 
      v-model="deleteDialogVisible" 
      title="删除确认"
      width="400px"
      destroy-on-close
    >
      <span>确定要删除客户「{{ deleteCustomerName }}」吗？此操作不可撤销。</span>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="deleteDialogVisible = false">取消</el-button>
          <el-button type="danger" @click="confirmDelete">确定删除</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, computed } from 'vue';

export default {
  name: 'CustomerTable',
  emits: ['handleEdit', 'handleDelete', 'handleViewOrders', 'size-change', 'current-change'],
  props: {
    customersData: {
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
    const deleteDialogVisible = ref(false);
    const deleteCustomerId = ref(null);
    const deleteCustomerName = ref('');
    
    // 分页后的数据
    const paginatedCustomers = computed(() => {
      const startIndex = (props.currentPage - 1) * props.pageSize;
      const endIndex = startIndex + props.pageSize;
      return props.customersData.slice(startIndex, endIndex);
    });
    
    // 获取会员等级名称
    const getLevelName = (level) => {
      // 直接返回传入的等级名称
      return level;
    };
    
    // 获取会员等级标签类型
    const getLevelTagType = (level) => {
      const typeMap = {
        '普通会员': 'default',
        'VIP会员': 'primary',
        '银卡会员': 'info',
        '金卡会员': 'warning',
        '钻石会员': 'danger'
      };
      return typeMap[level] || 'primary';
    };
    
    // 处理编辑
    const handleEdit = (customer) => {
      emit('handleEdit', customer);
    };
    
    // 处理查看订单
    const handleViewOrders = (customer) => {
      emit('handleViewOrders', customer);
    };
    
    // 处理删除确认
    const handleDeleteConfirm = (customer) => {
      deleteCustomerId.value = customer.id;
      deleteCustomerName.value = customer.name;
      deleteDialogVisible.value = true;
    };
    
    // 确认删除
    const confirmDelete = () => {
      emit('handleDelete', deleteCustomerId.value);
      deleteDialogVisible.value = false;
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
      deleteDialogVisible,
      deleteCustomerId,
      deleteCustomerName,
      paginatedCustomers,
      getLevelName,
      getLevelTagType,
      handleEdit,
      handleViewOrders,
      handleDeleteConfirm,
      confirmDelete,
      handleSizeChange,
      handleCurrentChange,
      props
    };
  }
};
</script>

<style scoped>
.customer-table {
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