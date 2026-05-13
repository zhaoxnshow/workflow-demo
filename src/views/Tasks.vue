<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>My Tasks</span>
      </template>
      <el-table :data="tasks" style="width: 100%">
        <el-table-column prop="title" label="Task" />
        <el-table-column prop="process" label="Process" />
        <el-table-column prop="assignee" label="Assignee" />
        <el-table-column prop="priority" label="Priority">
          <template #default="{ row }">
            <el-tag :type="row.priority === 'High' ? 'danger' : row.priority === 'Medium' ? 'warning' : 'info'">
              {{ row.priority }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="dueDate" label="Due Date" />
        <el-table-column label="Actions" width="150">
          <template #default>
            <el-button size="small" type="primary" link>Handle</el-button>
            <el-button size="small" type="info" link>View</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tasks = ref([
  { title: 'Approve Leave', process: 'Leave Request', assignee: 'Admin', priority: 'High', dueDate: '2024-01-20' },
  { title: 'Review Expense', process: 'Expense Report', assignee: 'Admin', priority: 'Medium', dueDate: '2024-01-22' },
  { title: 'Sign Contract', process: 'Purchase Order', assignee: 'Admin', priority: 'Low', dueDate: '2024-01-25' }
])
</script>
