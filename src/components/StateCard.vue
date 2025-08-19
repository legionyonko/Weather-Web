<template>
  <div class="state-card">
    <img :src="flag" alt="flag" class="state-flag" />
    <h2>{{ name }}</h2>
    <p>{{ districtCount }} districts</p>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  districtCount: Number,
  flag: String
});
</script>

<style scoped>
.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;   /* centers horizontally */
  justify-content: center;
  text-align: center;    /* centers text */
  padding: 15px;
  border-radius: 10px;
  background: #000000;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.state-card img {
  width: 80px;
  height: auto;
  margin-bottom: 10px;
}

.state-card:hover {
  transform: translateY(-5px);
}
.state-flag {
  size: 100%;
  width: 100%;
  margin-bottom: 0.5rem;
  border-radius: 6px;
}
</style>
