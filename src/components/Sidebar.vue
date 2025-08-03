<template>
  <div class="sidebar">
    <h2 class="logo">Home</h2>
    <ul>
      <li><router-link to="/dashboard">Dashboard</router-link></li>
      <li><router-link to="/products">Product List</router-link></li>
    </ul>
  </div>
</template>

<style scoped>
.sidebar {
  width: 200px;
  height: 100vh;
  background-color: #2d3e50;
  color: white;
  padding: 20px;
  box-sizing: border-box;
  border-radius: 10px;
}
.logo {
  font-size: 20px;
  margin-bottom: 30px;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 15px 0;
}
a {
  color: white;
  text-decoration: none;
}
a.router-link-exact-active {
  font-weight: bold;
}
</style>
