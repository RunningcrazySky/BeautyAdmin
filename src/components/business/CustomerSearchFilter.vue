<template>
  <div class="customer-search-filter">
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="客户姓名">
        <el-input
          v-model="searchForm.name"
          placeholder="请输入客户姓名"
          clearable
        />
      </el-form-item>
      
      <el-form-item label="联系电话">
        <el-input
          v-model="searchForm.phone"
          placeholder="请输入联系电话"
          clearable
        />
      </el-form-item>
      
      <el-form-item label="会员等级">
        <el-select
          v-model="searchForm.level"
          placeholder="请选择会员等级"
          clearable
        >
          <el-option label="普通会员" value="normal" />
          <el-option label="银卡会员" value="silver" />
          <el-option label="金卡会员" value="gold" />
          <el-option label="钻石会员" value="diamond" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="注册时间">
        <el-date-picker
          v-model="searchForm.registerDateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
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
import { ref } from 'vue';

export default {
  name: 'CustomerSearchFilter',
  emits: ['search'],
  setup(props, { emit }) {
    // 搜索表单数据
    const searchForm = ref({
      name: '',
      phone: '',
      level: '',
      registerDateRange: []
    });
    
    // 处理搜索
    const handleSearch = () => {
      // 构建搜索参数
      emit('search', searchForm.value);
    };
    
    // 处理重置
    const handleReset = () => {
      searchForm.value = {
        name: '',
        phone: '',
        level: '',
        registerDateRange: []
      };
    };
    
    return {
      searchForm,
      handleSearch,
      handleReset
    };
  }
};
</script>

<style scoped>
.customer-search-filter {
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