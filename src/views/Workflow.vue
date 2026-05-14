<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>工作流管理</span>
          <el-button type="primary" :icon="Plus" @click="handleCreate">新建流程</el-button>
        </div>
      </template>
      <el-table :data="workflows" style="width: 100%">
        <el-table-column prop="name" label="流程名称" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="version" label="版本" width="80" />
        <el-table-column prop="creator" label="创建人" width="120" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column prop="updateTime" label="更新时间" width="180" />
        <el-table-column label="操作" width="240" fixed="right">
          <template #default="{ row }">
            <el-button size="small" type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="success" link @click="handleDeploy(row)">部署</el-button>
            <el-button size="small" type="warning" link @click="handleCopy(row)">复制</el-button>
            <el-button size="small" type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()

const workflows = ref([
  { id: '1', name: '请假审批', status: '已部署', version: 'v1.0', creator: 'Admin', createTime: '2024-01-15 10:30', updateTime: '2024-01-15 14:20' },
  { id: '2', name: '报销审批', status: '已部署', version: 'v2.1', creator: 'Admin', createTime: '2024-01-12 09:00', updateTime: '2024-01-14 16:45' },
  { id: '3', name: '采购审批', status: '草稿', version: 'v1.0', creator: 'Admin', createTime: '2024-01-10 15:20', updateTime: '2024-01-10 15:20' }
])

function getStatusType(status) {
  const map = { '已部署': 'success', '草稿': 'info', '已停用': 'danger' }
  return map[status] || 'info'
}

function handleCreate() {
  router.push('/workflow/create')
}

function handleEdit(row) {
  router.push(`/workflow/edit/${row.id}`)
}

function handleDeploy(row) {
  ElMessageBox.confirm(`确定要部署流程「${row.name}」吗？`, '确认部署', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    ElMessage.success('部署成功')
  }).catch(() => {})
}

function handleCopy(row) {
  const newWorkflow = {
    ...row,
    id: String(Date.now()),
    name: `${row.name} - 副本`,
    status: '草稿',
    createTime: new Date().toLocaleString(),
    updateTime: new Date().toLocaleString()
  }
  workflows.value.push(newWorkflow)
  ElMessage.success('复制成功')
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定要删除流程「${row.name}」吗？此操作不可恢复。`, '确认删除', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    workflows.value = workflows.value.filter(w => w.id !== row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
