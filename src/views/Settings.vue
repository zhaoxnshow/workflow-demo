<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>System Settings</span>
      </template>
      <el-form label-width="120px" style="max-width: 500px">
        <el-form-item label="Language">
          <el-select v-model="locale" @change="changeLocale">
            <el-option label="English" value="en" />
            <el-option label="Chinese" value="zh-CN" />
          </el-select>
        </el-form-item>
        <el-form-item label="Theme">
          <el-select v-model="theme">
            <el-option label="Light" value="light" />
            <el-option label="Dark" value="dark" />
          </el-select>
        </el-form-item>
        <el-form-item label="Notifications">
          <el-switch v-model="notifications" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary">Save Settings</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const theme = ref('light')
const notifications = ref(true)

const changeLocale = (val) => {
  locale.value = val
}
</script>
