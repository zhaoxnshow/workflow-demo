import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{"name":"","avatar":"","role":""}'))
  const token = ref(localStorage.getItem('token') || '')

  function login(username, password) {
    return new Promise((resolve, reject) => {
      // Mock login
      setTimeout(() => {
        if (username === 'admin' && password === '123456') {
          token.value = 'mock-token-' + Date.now()
          userInfo.value = { name: 'Admin', avatar: '', role: 'Administrator' }
          localStorage.setItem('token', token.value)
          localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
          resolve(userInfo.value)
        } else {
          reject(new Error('Invalid username or password'))
        }
      }, 500)
    })
  }

  function logout() {
    token.value = ''
    userInfo.value = { name: '', avatar: '', role: '' }
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  return { userInfo, token, login, logout }
})
