<template>
  <div class="container mt-4">
    <nav class="mb-4">
      <router-link to="/" class="btn btn-primary me-2">Home</router-link>
      <router-link to="/add" class="btn btn-success">Add Contact</router-link>
      <router-link to="/about" class="btn btn-success">About</router-link>
    </nav>
    <router-view />
  </div>
</template>
