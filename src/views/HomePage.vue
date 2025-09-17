<template>
  <div>
    <h2>Contact List</h2>
    <div v-if="error" class="alert alert-danger">
      {{ error }}
      <button @click="error = null" class="btn btn-sm btn-outline-light ms-2">Dismiss</button>
    </div>
    <ul v-if="contacts.length">
      <li v-for="contact in contacts" :key="contact.id">
        {{ contact.name }} ({{ contact.email }})
      </li>
    </ul>
    <div v-else-if="!error">Loading...</div>
    <div v-else></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const contacts = ref([])
const error = ref(null)

async function fetchContacts() {
  try {
    error.value = null
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) throw new Error('Failed to fetch contacts')
    contacts.value = await res.json()
  } catch (err) {
    error.value = err.message
  }
}

onMounted(() => {
  fetchContacts()
})
</script>
