<template>
  <div class="home-container">
    <el-card class="welcome-card">
      <h1>{{ t('home.welcome') }}</h1>
      <p>{{ t('home.description') }}</p>
    </el-card>

    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>Pending Tasks</template>
          <div class="stat-value">12</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>Active Workflows</template>
          <div class="stat-value">5</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>Completed Today</template>
          <div class="stat-value">8</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <template #header>Total Processes</template>
          <div class="stat-value">26</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style scoped>
.home-container {
  padding: 0;
}
.welcome-card {
  margin-bottom: 20px;
}
.welcome-card h1 {
  font-size: 24px;
  color: #333;
  margin-bottom: 10px;
}
.welcome-card p {
  color: #666;
  font-size: 14px;
}
.stats-row {
  margin-top: 20px;
}
.stat-value {
  font-size: 36px;
  font-weight: bold;
  color: #409EFF;
  text-align: center;
  padding: 20px 0;
}
</style>
