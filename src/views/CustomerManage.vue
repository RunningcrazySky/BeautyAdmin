<template>
  <div class="customer-manage">
    <el-card>
      <div class="card-header">
        <h2>客户管理</h2>
        <div class="header-actions">
          <el-button type="primary" @click="handleAddCustomer">
            <el-icon><Plus /></el-icon>
            新增客户
          </el-button>
        </div>
      </div>
      
      <CustomerSearchFilter 
        :searchKeyword="searchKeyword"
        :filterGender="filterGender"
        :filterDateRange="filterDateRange"
        @update:searchKeyword="searchKeyword = $event"
        @update:filterGender="filterGender = $event"
        @update:filterDateRange="filterDateRange = $event"
        @search="handleSearch"
      />
      
      <CustomerTable 
        :customersData="customersData"
        :loading="loading"
        :totalCount="totalCount"
        :currentPage="currentPage"
        :pageSize="pageSize"
        @handleEdit="handleEdit"
        @handleDelete="handleDelete"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
    
    <!-- 新增/编辑客户弹窗 -->
    <CustomerFormDialog 
      v-model:visible="dialogVisible"
      :title="dialogTitle"
      :customerData="currentCustomer"
      @save="handleSave"
    />
  </div>
</template>

<script>
import { ref } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import CustomerSearchFilter from '../components/business/CustomerSearchFilter.vue';
import CustomerTable from '../components/business/CustomerTable.vue';
import CustomerFormDialog from '../components/forms/CustomerFormDialog.vue';

export default {
  name: 'CustomerManage',
  components: {
    Plus,
    CustomerSearchFilter,
    CustomerTable,
    CustomerFormDialog
  },
  setup() {
    const searchKeyword = ref('');
    const filterGender = ref('');
    const filterDateRange = ref([]);
    const loading = ref(false);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalCount = ref(0);
    const dialogVisible = ref(false);
    const dialogTitle = ref('');
    const currentCustomer = ref({});
    
    // 客户数据
    const customersData = ref([
      { 
        id: 1, 
        name: '张三', 
        gender: 'male', 
        phone: '13812345678', 
        age: 28, 
        registerDate: '2023-01-15', 
        membershipLevel: 'VIP会员', 
        totalConsumption: 5280.50, 
        lastVisit: '2023-06-10' 
      },
      { 
        id: 2, 
        name: '李四', 
        gender: 'female', 
        phone: '13987654321', 
        age: 32, 
        registerDate: '2023-02-20', 
        membershipLevel: '普通会员', 
        totalConsumption: 3560.25, 
        lastVisit: '2023-06-15' 
      },
      { 
        id: 3, 
        name: '王五', 
        gender: 'male', 
        phone: '13765432109', 
        age: 45, 
        registerDate: '2022-11-10', 
        membershipLevel: '钻石会员', 
        totalConsumption: 12500.75, 
        lastVisit: '2023-06-05' 
      },
      { 
        id: 4, 
        name: '赵六', 
        gender: 'female', 
        phone: '13654321098', 
        age: 25, 
        registerDate: '2023-03-05', 
        membershipLevel: '普通会员', 
        totalConsumption: 1890.00, 
        lastVisit: '2023-06-18' 
      },
      { 
        id: 5, 
        name: '钱七', 
        gender: 'male', 
        phone: '13543210987', 
        age: 38, 
        registerDate: '2023-01-30', 
        membershipLevel: 'VIP会员', 
        totalConsumption: 8650.25, 
        lastVisit: '2023-06-02' 
      }
    ]);
    
    // 设置总条数
    totalCount.value = customersData.value.length;
    
    // 处理搜索
    const handleSearch = () => {
      loading.value = true;
      // 模拟搜索延迟
      setTimeout(() => {
        // 实际应用中，这里会调用API获取数据并更新totalCount
        // 为了演示，我们仍然使用完整的数据列表
        totalCount.value = customersData.value.length;
        loading.value = false;
      }, 500);
    };
    
    // 处理新增客户
    const handleAddCustomer = () => {
      dialogTitle.value = '新增客户';
      currentCustomer.value = {
        gender: 'male',
        membershipLevel: '普通会员',
        totalConsumption: 0
      };
      dialogVisible.value = true;
    };
    
    // 处理编辑客户
    const handleEdit = (customer) => {
      dialogTitle.value = '编辑客户';
      currentCustomer.value = { ...customer };
      dialogVisible.value = true;
    };
    
    // 处理删除客户
    const handleDelete = (id) => {
      // 实际应用中，这里会调用API删除数据
      customersData.value = customersData.value.filter(item => item.id !== id);
      totalCount.value = customersData.value.length;
    };
    
    // 处理保存客户
    const handleSave = (customerData) => {
      // 实际应用中，这里会调用API保存数据
      if (customerData.id) {
        // 编辑现有客户
        const index = customersData.value.findIndex(item => item.id === customerData.id);
        if (index !== -1) {
          customersData.value[index] = { ...customerData };
        }
      } else {
        // 新增客户
        const newId = Math.max(...customersData.value.map(item => item.id)) + 1;
        customersData.value.push({
          ...customerData,
          id: newId,
          registerDate: new Date().toISOString().split('T')[0],
          lastVisit: new Date().toISOString().split('T')[0]
        });
        totalCount.value = customersData.value.length;
      }
      dialogVisible.value = false;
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
      searchKeyword,
      filterGender,
      filterDateRange,
      loading,
      currentPage,
      pageSize,
      totalCount,
      dialogVisible,
      dialogTitle,
      currentCustomer,
      customersData,
      handleSearch,
      handleAddCustomer,
      handleEdit,
      handleDelete,
      handleSave,
      handleSizeChange,
      handleCurrentChange
    };
  }
};
</script>

<style scoped>
.customer-manage {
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