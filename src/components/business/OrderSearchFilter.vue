<template>
  <div class="order-search-filter">
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="订单编号">
        <el-input
          v-model="searchForm.orderNumber"
          placeholder="请输入订单编号"
          clearable
          @clear="$emit('update:orderNumber', '')"
          @input="$emit('update:orderNumber', $event)"
        />
      </el-form-item>
      
      <el-form-item label="客户信息">
        <el-input
          v-model="searchForm.customerInfo"
          placeholder="请输入客户姓名或电话"
          clearable
        />
      </el-form-item>
      
      <el-form-item label="订单状态">
        <el-select
          v-model="searchForm.status"
          placeholder="请选择订单状态"
          clearable
          @clear="$emit('update:statusFilter', '')"
          @change="$emit('update:statusFilter', $event)"
        >
          <el-option label="待付款" value="pending_payment" />
          <el-option label="待发货" value="pending_shipment" />
          <el-option label="已发货" value="shipped" />
          <el-option label="已完成" value="completed" />
          <el-option label="已取消" value="cancelled" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="下单时间">
        <el-date-picker
          v-model="searchForm.dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          @change="handleDateRangeChange"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ref, watch } from 'vue';

export default {
  name: 'OrderSearchFilter',
  emits: ['update:orderNumber', 'update:statusFilter', 'update:dateRange', 'search'],
  props: {
    orderNumber: {
      type: String,
      default: ''
    },
    statusFilter: {
      type: String,
      default: ''
    },
    dateRange: {
      type: Array,
      default: () => []
    }
  },
  setup(props, { emit }) {
    // 搜索表单数据
    const searchForm = ref({
      orderNumber: props.orderNumber,
      customerInfo: '',
      status: props.statusFilter,
      dateRange: props.dateRange
    });
    
    // 监听props变化，更新表单数据
    watch(() => props.orderNumber, (newValue) => {
      searchForm.value.orderNumber = newValue;
    });
    
    watch(() => props.statusFilter, (newValue) => {
      searchForm.value.status = newValue;
    });
    
    watch(() => props.dateRange, (newValue) => {
      searchForm.value.dateRange = newValue;
    });
    
    // 处理日期范围变化
    const handleDateRangeChange = (value) => {
      emit('update:dateRange', value);
    };
    
    // 处理搜索
    const handleSearch = () => {
      // 构建搜索参数
      const searchParams = {
        orderNumber: searchForm.value.orderNumber,
        customerInfo: searchForm.value.customerInfo,
        status: searchForm.value.status,
        dateRange: searchForm.value.dateRange
      };
      
      // 触发搜索事件
      emit('search', searchParams);
    };
    
    // 处理重置
    const handleReset = () => {
      searchForm.value = {
        orderNumber: '',
        customerInfo: '',
        status: '',
        dateRange: []
      };
      
      // 触发重置事件
      emit('update:orderNumber', '');
      emit('update:statusFilter', '');
      emit('update:dateRange', []);
    };
    
    return {
      searchForm,
      handleDateRangeChange,
      handleSearch,
      handleReset
    };
  }
};
</script>

<style scoped>
.order-search-filter {
  margin-bottom: 20px;
}

.search-form {
  padding: 15px;
  background-color: #ffffff;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* 适配小屏幕 */
@media (max-width: 1200px) {
  .search-form {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .search-form .el-form-item {
    margin-bottom: 10px;
  }
}
</style>