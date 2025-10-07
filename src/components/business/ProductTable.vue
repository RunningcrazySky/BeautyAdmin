<template>
  <div class="product-table">
    <el-table 
      :data="paginatedProducts" 
      style="width: 100%" 
      v-loading="props.loading"
      border
      stripe
      max-height="500"
      fit
    >
      <el-table-column prop="id" label="产品ID" width="100" />
      <el-table-column prop="name" label="产品名称" min-width="220">
        <template #default="scope">
          <div class="product-name">
            <img v-if="scope.row.imageUrl" :src="scope.row.imageUrl" alt="产品图片" class="product-image">
            <div class="product-name-text" :title="scope.row.name">{{ scope.row.name }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="category" label="分类" width="120">
        <template #default="scope">
          <el-tag :type="getCategoryTagType(scope.row.category)">
            {{ getCategoryName(scope.row.category) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="price" label="价格" width="120" align="right">
        <template #default="scope">
          ¥{{ scope.row.price.toFixed(2) }}
        </template>
      </el-table-column>
      <el-table-column prop="stock" label="库存" width="100" align="center" />
      <el-table-column prop="sales" label="销量" width="100" align="center" />
      <el-table-column prop="status" label="状态" width="120" align="center">
        <template #default="scope">
          <el-switch
            v-model="scope.row.status"
            :active-value="'on'"
            :inactive-value="'off'"
            @change="handleStatusChange(scope.row)"
          />
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column label="操作" width="180" fixed="right" align="center">
        <template #default="scope">
          <el-button type="primary" link @click="handleEdit(scope.row)">编辑</el-button>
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
      <span>确定要删除产品「{{ deleteProductName }}」吗？此操作不可撤销。</span>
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
  name: 'ProductTable',
  emits: ['handleEdit', 'handleDelete', 'handleStatusChange', 'size-change', 'current-change'],
  props: {
    productsData: {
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
    const deleteProductId = ref(null);
    const deleteProductName = ref('');
    
    // 分页后的数据
    const paginatedProducts = computed(() => {
      const startIndex = (props.currentPage - 1) * props.pageSize;
      const endIndex = startIndex + props.pageSize;
      return props.productsData.slice(startIndex, endIndex);
    });
    
    // 获取分类名称
    const getCategoryName = (category) => {
      const categoryMap = {
        skincare: '护肤',
        makeup: '彩妆',
        perfume: '香水',
        haircare: '美发',
        bodycare: '身体护理'
      };
      return categoryMap[category] || category;
    };
    
    // 获取分类标签类型
    const getCategoryTagType = (category) => {
      const typeMap = {
        skincare: 'primary',
        makeup: 'success',
        perfume: 'warning',
        haircare: 'info',
        bodycare: 'danger'
      };
      return typeMap[category] || 'default';
    };
    
    // 处理编辑
    const handleEdit = (product) => {
      emit('handleEdit', product);
    };
    
    // 处理删除确认
    const handleDeleteConfirm = (product) => {
      deleteProductId.value = product.id;
      deleteProductName.value = product.name;
      deleteDialogVisible.value = true;
    };
    
    // 确认删除
    const confirmDelete = () => {
      emit('handleDelete', deleteProductId.value);
      deleteDialogVisible.value = false;
    };
    
    // 处理状态变更
    const handleStatusChange = (product) => {
      emit('handleStatusChange', product);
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
      deleteProductId,
      deleteProductName,
      paginatedProducts,
      getCategoryName,
      getCategoryTagType,
      handleEdit,
      handleDeleteConfirm,
      confirmDelete,
      handleStatusChange,
      handleSizeChange,
      handleCurrentChange,
      props
    };
  }
};
</script>

<style scoped>
.product-table {
  margin-top: 10px;
}

.product-name {
  display: flex;
  align-items: center;
  gap: 10px;
  word-break: break-word;
}

.product-name-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.product-image {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>