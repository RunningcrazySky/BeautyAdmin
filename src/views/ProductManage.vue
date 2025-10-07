<template>
  <div class="product-manage">
    <el-card>
      <div class="card-header">
        <h2>产品管理</h2>
        <div class="header-actions">
          <el-button type="primary" @click="handleAddProduct">
            <el-icon><Plus /></el-icon>
            新增产品
          </el-button>
        </div>
      </div>
      
      <ProductSearchFilter 
        :searchKeyword="searchKeyword"
        :categoryFilter="categoryFilter"
        :priceRange="priceRange"
        @update:searchKeyword="searchKeyword = $event"
        @update:categoryFilter="categoryFilter = $event"
        @update:priceRange="priceRange = $event"
        @search="handleSearch"
      />
      
      <ProductTable 
        :productsData="productsData"
        :loading="loading"
        :totalCount="totalCount"
        :currentPage="currentPage"
        :pageSize="pageSize"
        @handleEdit="handleEdit"
        @handleDelete="handleDelete"
        @handleStatusChange="handleStatusChange"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
    
    <!-- 新增/编辑产品弹窗 -->
    <ProductFormDialog 
      v-model:visible="dialogVisible"
      :title="dialogTitle"
      :productData="currentProduct"
      :categories="categories"
      @save="handleSave"
    />
  </div>
</template>

<script>
import { ref } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import ProductSearchFilter from '../components/business/ProductSearchFilter.vue';
import ProductTable from '../components/business/ProductTable.vue';
import ProductFormDialog from '../components/forms/ProductFormDialog.vue';

export default {
  name: 'ProductManage',
  components: {
    Plus,
    ProductSearchFilter,
    ProductTable,
    ProductFormDialog
  },
  setup() {
    const searchKeyword = ref('');
    const categoryFilter = ref('');
    const priceRange = ref([]);
    const loading = ref(false);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalCount = ref(0);
    const dialogVisible = ref(false);
    const dialogTitle = ref('');
    const currentProduct = ref({});
    
    // 产品分类
    const categories = ref([
      { label: '护肤', value: 'skincare' },
      { label: '彩妆', value: 'makeup' },
      { label: '香水', value: 'perfume' },
      { label: '美发', value: 'haircare' },
      { label: '身体护理', value: 'bodycare' }
    ]);
    
    // 产品数据
    const productsData = ref([
      {
        id: 1,
        name: '玫瑰焕颜精华液',
        category: 'skincare',
        price: 298.00,
        stock: 150,
        sales: 86,
        status: 'on',
        description: '富含玫瑰精华，深层滋养肌肤，提亮肤色',
        createTime: '2023-05-10'
      },
      {
        id: 2,
        name: '丝绒哑光口红',
        category: 'makeup',
        price: 158.00,
        stock: 200,
        sales: 125,
        status: 'on',
        description: '持久哑光质地，浓郁显色，不拔干',
        createTime: '2023-04-22'
      },
      {
        id: 3,
        name: '清新淡雅香水',
        category: 'perfume',
        price: 458.00,
        stock: 80,
        sales: 42,
        status: 'on',
        description: '花果香调，持久留香，适合日常使用',
        createTime: '2023-05-01'
      },
      {
        id: 4,
        name: '修护发膜',
        category: 'haircare',
        price: 88.00,
        stock: 300,
        sales: 205,
        status: 'on',
        description: '深层修护受损发质，令头发柔顺亮泽',
        createTime: '2023-03-15'
      },
      {
        id: 5,
        name: '滋润身体乳',
        category: 'bodycare',
        price: 68.00,
        stock: 250,
        sales: 186,
        status: 'off',
        description: '24小时持久滋润，质地轻盈不油腻',
        createTime: '2023-02-28'
      }
    ]);
    
    // 设置总条数
    totalCount.value = productsData.value.length;
    
    // 处理搜索
    const handleSearch = () => {
      loading.value = true;
      // 模拟搜索延迟
      setTimeout(() => {
        // 实际应用中，这里会调用API获取数据并更新totalCount
        // 为了演示，我们仍然使用完整的数据列表
        totalCount.value = productsData.value.length;
        loading.value = false;
      }, 500);
    };
    
    // 处理新增产品
    const handleAddProduct = () => {
      dialogTitle.value = '新增产品';
      currentProduct.value = {
        status: 'on',
        stock: 0,
        sales: 0
      };
      dialogVisible.value = true;
    };
    
    // 处理编辑产品
    const handleEdit = (product) => {
      dialogTitle.value = '编辑产品';
      currentProduct.value = { ...product };
      dialogVisible.value = true;
    };
    
    // 处理删除产品
    const handleDelete = (id) => {
      // 实际应用中，这里会调用API删除数据
      productsData.value = productsData.value.filter(item => item.id !== id);
      totalCount.value = productsData.value.length;
    };
    
    // 处理产品状态变更
    const handleStatusChange = (product) => {
      // 实际应用中，这里会调用API更新状态
      const index = productsData.value.findIndex(item => item.id === product.id);
      if (index !== -1) {
        productsData.value[index].status = product.status;
      }
    };
    
    // 处理保存产品
    const handleSave = (productData) => {
      // 实际应用中，这里会调用API保存数据
      if (productData.id) {
        // 编辑现有产品
        const index = productsData.value.findIndex(item => item.id === productData.id);
        if (index !== -1) {
          productsData.value[index] = { ...productData };
        }
      } else {
        // 新增产品
        const newId = Math.max(...productsData.value.map(item => item.id)) + 1;
        productsData.value.push({
          ...productData,
          id: newId,
          createTime: new Date().toISOString().split('T')[0]
        });
        totalCount.value = productsData.value.length;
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
      categoryFilter,
      priceRange,
      loading,
      currentPage,
      pageSize,
      totalCount,
      dialogVisible,
      dialogTitle,
      currentProduct,
      categories,
      productsData,
      handleSearch,
      handleAddProduct,
      handleEdit,
      handleDelete,
      handleStatusChange,
      handleSave,
      handleSizeChange,
      handleCurrentChange
    };
  }
};
</script>

<style scoped>
.product-manage {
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