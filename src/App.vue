<template>
  <!-- Top Banner -->
  <div class="top-banner">
      <h1 class="header">Weather In Malaysia</h1>
      <input
      type="text"
      v-model="searchQuery"
      placeholder="Search states..."
      class="search-bar"
      />
  </div>

  <!-- State Cards -->
  <div class="states-grid">
    <StateCard
      v-for="state in filteredStates"
      :key="state.name"
      :name="state.name"
      :districtCount="state.districtCount"
      :flag="state.flag"
      @click="selectState(state.name)"
    />
  </div>

  <!-- District Dropdown -->
  <div v-if="districts.length" class="district-dropdown">
    <h2>Select District in {{ selectedState }}</h2>
    <select v-model="selectedDistrict" @change="getWeather(selectedDistrict)">
      <option disabled value="">-- Select District --</option>
      <option v-for="district in districts" :key="district.district" :value="district.district">
        {{ district.district }}
      </option>
    </select>
  </div>

  <!-- Weather Results -->
  <div v-if="weather" class="weather-results">
    <h3>Weather in {{ selectedDistrict }}</h3>
    🌡 Temperature: {{ weather.temperature }}°C<br>
    💧 Humidity: {{ weather.humidity }}%<br>
    💨 Wind: {{ weather.wind_speed }} m/s<br>
    ⛅ Condition: {{ weather.condition }}
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import StateCard from './components/StateCard.vue';
import { states } from './locations.js';

const searchQuery = ref('');
const districts = ref([]);
const selectedState = ref('');
const selectedDistrict = ref('');
const weather = ref(null);

const statesArray = states;

// Filter states based on search query
const filteredStates = computed(() => {
  if (!searchQuery.value) return statesArray;
  return statesArray.filter(state =>
    state.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Fetch districts for a state
const selectState = async (stateName) => {
  selectedState.value = stateName;
  districts.value = [];
  selectedDistrict.value = '';
  weather.value = null;

  try {
    const res = await fetch(`http://localhost:3000/districts/${encodeURIComponent(stateName)}`);
    const data = await res.json();
    districts.value = data;
  } catch (err) {
    console.error(err);
  }
};

// Fetch weather for a district
const getWeather = async (districtName) => {
  try {
    const res = await fetch(`http://localhost:3000/weather/${encodeURIComponent(districtName)}`);
    const data = await res.json();
    weather.value = data;
  } catch (err) {
    console.error(err);
  }
};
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
  background: #1a1a1a;
  box-shadow: 0 4px 8px rgba(0,0,0,0.4);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.state-card img {
  width: 80px;
  height: auto;
  margin-bottom: 10px;
}

.top-banner {
  height:400px ;
  text-align: center;
  margin-bottom: 20px;
  background-image: url('https://www.pelago.com/img/countries/malaysia/0727-1550_malaysia.jpg');
  background-size: cover;
  background-position: top right bottom left;
  background-repeat: no-repeat; 
  padding: 40px 0 30px 0;
  color: white; 
}
.header {
  font-size: 4em;
  margin-bottom: 10px;
  
} 

.search-bar {
  flex: 1;
  min-width: 200px;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.states-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
  padding: 1rem 0;
}
.district-dropdown {
  align-items: center;
  margin-left: 43%;
  margin-top: 1rem;
  padding: 1rem;
}
.district-dropdown select {
  padding: 10px;
  font-size: 1rem;
  border-radius: 8px;
  margin-left: 3%;
}
.weather-results {
  background: #f0f4f8;
  font-size: 1.4em;
  margin-bottom: 5%;
  margin-top: 1rem;
  padding: 1rem;
  background: #000000;
  border-radius: 12px;
  text-align: center;
}

</style>
