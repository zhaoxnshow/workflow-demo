<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>Workflow Management</span>
          <el-button type="primary" :icon="Plus">New Process</el-button>
        </div>
      </template>
      <el-table :data="workflows" style="width: 100%">
        <el-table-column prop="name" label="Process Name" />
        <el-table-column prop="status" label="Status">
          <template #default="{ row }">
            <el-tag :type="row.status === 'Active' ? 'success' : 'info'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="creator" label="Creator" />
        <el-table-column prop="createTime" label="Created" />
        <el-table-column label="Actions" width="200">
          <template #default>
            <el-button size="small" type="primary" link>Edit</el-button>
            <el-button size="small" type="primary" link>Deploy</el-button>
            <el-button size="small" type="danger" link>Delete</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const workflows = ref([
  { name: 'Leave Request', status: 'Active', creator: 'Admin', createTime: '2024-01-15' },
  { name: 'Expense Report', status: 'Active', creator: 'Admin', createTime: '2024-01-12' },
  { name: 'Purchase Order', status: 'Draft', creator: 'Admin', createTime: '2024-01-10' }
])
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
