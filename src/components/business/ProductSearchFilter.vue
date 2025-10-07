<template>
  <div class="product-search-filter">
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="产品名称">
        <el-input
          v-model="searchForm.keyword"
          placeholder="请输入产品名称"
          clearable
          @clear="$emit('update:searchKeyword', '')"
          @input="$emit('update:searchKeyword', $event)"
        />
      </el-form-item>
      
      <el-form-item label="分类">
        <el-select
          v-model="searchForm.category"
          placeholder="请选择产品分类"
          clearable
          @clear="$emit('update:categoryFilter', '')"
          @change="$emit('update:categoryFilter', $event)"
        >
          <el-option label="护肤" value="skincare" />
          <el-option label="彩妆" value="makeup" />
          <el-option label="香水" value="perfume" />
          <el-option label="美发" value="haircare" />
          <el-option label="身体护理" value="bodycare" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="价格范围">
        <el-input-number
          v-model="searchForm.minPrice"
          placeholder="最低价格"
          :min="0"
          :step="1"
          class="price-input"
          @change="handlePriceChange"
        />
        <span class="price-separator">-</span>
        <el-input-number
          v-model="searchForm.maxPrice"
          placeholder="最高价格"
          :min="0"
          :step="1"
          class="price-input"
          @change="handlePriceChange"
        />
      </el-form-item>
      
      <el-form-item label="状态">
        <el-select
          v-model="searchForm.status"
          placeholder="请选择产品状态"
          clearable
        >
          <el-option label="上架" value="on" />
          <el-option label="下架" value="off" />
        </el-select>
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
  name: 'ProductSearchFilter',
  emits: ['update:searchKeyword', 'update:categoryFilter', 'update:priceRange', 'search'],
  props: {
    searchKeyword: {
      type: String,
      default: ''
    },
    categoryFilter: {
      type: String,
      default: ''
    },
    priceRange: {
      type: Array,
      default: () => []
    }
  },
  setup(props, { emit }) {
    // 搜索表单数据
    const searchForm = ref({
      keyword: props.searchKeyword,
      category: props.categoryFilter,
      minPrice: props.priceRange[0] || null,
      maxPrice: props.priceRange[1] || null,
      status: ''
    });
    
    // 监听props变化，更新表单数据
    watch(() => props.searchKeyword, (newValue) => {
      searchForm.value.keyword = newValue;
    });
    
    watch(() => props.categoryFilter, (newValue) => {
      searchForm.value.category = newValue;
    });
    
    watch(() => props.priceRange, (newValue) => {
      searchForm.value.minPrice = newValue[0] || null;
      searchForm.value.maxPrice = newValue[1] || null;
    });
    
    // 处理价格变化
    const handlePriceChange = () => {
      const priceRange = [
        searchForm.value.minPrice || null,
        searchForm.value.maxPrice || null
      ];
      emit('update:priceRange', priceRange);
    };
    
    // 处理搜索
    const handleSearch = () => {
      // 构建搜索参数
      const searchParams = {
        keyword: searchForm.value.keyword,
        category: searchForm.value.category,
        priceRange: [
          searchForm.value.minPrice || null,
          searchForm.value.maxPrice || null
        ],
        status: searchForm.value.status
      };
      
      // 触发搜索事件
      emit('search', searchParams);
    };
    
    // 处理重置
    const handleReset = () => {
      searchForm.value = {
        keyword: '',
        category: '',
        minPrice: null,
        maxPrice: null,
        status: ''
      };
      
      // 触发重置事件
      emit('update:searchKeyword', '');
      emit('update:categoryFilter', '');
      emit('update:priceRange', []);
    };
    
    return {
      searchForm,
      handlePriceChange,
      handleSearch,
      handleReset
    };
  }
};
</script>

<style scoped>
.product-search-filter {
  margin-bottom: 20px;
}

.search-form {
  padding: 15px;
  background-color: #ffffff;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.price-input {
  width: 100px;
}

.price-separator {
  margin: 0 5px;
  color: #909399;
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