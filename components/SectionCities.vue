<template>
  <section id="cities" class="cities section-bg">
    <img class="cities__bg-curve" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />
    <img class="cities__decor-ball" src="https://static.tildacdn.com/tild3039-6433-4666-b133-333838633534/photo.png" alt="" />

    <div class="container cities__inner">
      <div class="cities__card">
        <h2 class="cities__title">
          Выбирай город <span class="cities__title--blue">твоей </span>карьеры
        </h2>

        <div class="cities__tabs" ref="tabsRef">
          <button
            v-for="(city, idx) in cities"
            :key="idx"
            class="cities__tab"
            :class="{ active: activeIdx === idx }"
            @click="setActive(idx)"
          >
            <div class="cities__tab-city">{{ city.name }}</div>
            <div class="cities__tab-date">{{ city.date }}</div>
          </button>
        </div>

        <div class="cities__display">
          <div
            class="cities__display-bg"
            :style="{ background: currentBg }"
          />
          <div class="cities__display-overlay" />
          <div class="cities__display-content" :class="contentClass">
            <div class="cities__display-header">
              <span class="cities__display-city">{{ currentCity.name }}</span>
              <span class="cities__display-date-badge">{{ currentCity.date }}</span>
            </div>
            <div class="cities__display-info">
              <div class="cities__display-row">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15.2 7.16L7.2 3.7V2.75c0-.41-.34-.75-.75-.75s-.75.34-.75.75v18.5c0 .41.34.75.75.75s.75-.34.75-.75v-3.96l8.22-4.06c1.66-.86 2.55-1.97 2.5-3.14-.05-1.17-1.02-2.21-2.73-2.93z" fill="white"/>
                </svg>
                <span>Локация (описание локации)</span>
              </div>
              <div class="cities__display-row">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20.62 8.45C19.57 3.83 15.54 1.75 12 1.75s-7.58 2.07-8.63 6.69C2.2 13.6 5.36 17.97 8.22 20.72a4.4 4.4 0 003.78 1.53 4.4 4.4 0 003.77-1.53c2.86-2.75 6.02-7.11 4.85-12.27zM12 13.46a3.15 3.15 0 110-6.3 3.15 3.15 0 010 6.3z" fill="white"/>
                </svg>
                <span>Адрес: тут будет указан адрес</span>
              </div>
            </div>
          </div>

          <button class="cities__respond-btn" @click="handleRespond">
            <span class="cities__respond-text">откликнуться</span>
            <span class="cities__respond-arrow">
              <svg class="arrow-default" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M24.74 19.14V6.26l-6.54 6.57c2.39-2.4 6.49-.73 6.51 2.66l.03 3.65z" fill="#2C79FD"/>
                <path d="M24.74 6.26H11.86l3.63.01c3.42.01 5.12 4.14 2.71 6.56l6.54-6.57z" fill="#2C79FD"/>
                <path d="M6 25l12.2-12.17M24.74 6.26H11.86M24.74 6.26v12.88M24.74 6.26l-6.54 6.57M7.57 6.26h4.29M24.74 23.43v-4.29M11.86 6.26l3.63.01c3.42.01 5.12 4.14 2.71 6.56M24.74 19.14l-.03-3.65c-.02-3.39-4.12-5.06-6.51-2.66" stroke="#2C79FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg class="arrow-hover" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M24.74 19.14V6.26l-6.54 6.57c2.39-2.4 6.49-.73 6.51 2.66l.03 3.65z" fill="#fff"/>
                <path d="M24.74 6.26H11.86l3.63.01c3.42.01 5.12 4.14 2.71 6.56l6.54-6.57z" fill="#fff"/>
                <path d="M6 25l12.2-12.17M24.74 6.26H11.86M24.74 6.26v12.88M24.74 6.26l-6.54 6.57M7.57 6.26h4.29M24.74 23.43v-4.29M11.86 6.26l3.63.01c3.42.01 5.12 4.14 2.71 6.56M24.74 19.14l-.03-3.65c-.02-3.39-4.12-5.06-6.51-2.66" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const cities = [
  { name: 'Новосибирск', date: '16 мая', link: '#', bg: 'url(https://static.tildacdn.com/tild6564-6532-4438-b631-653438356166/_dsc-749.jpg) center/cover' },
  { name: 'Саратов', date: '23 мая', link: '#', bg: 'url(https://static.tildacdn.com/tild3939-6331-4532-b162-303164393339/-DSC03009-_1_.jpeg) center/cover' },
  { name: 'Красноярск', date: '30 мая', link: '#', bg: 'url(https://static.tildacdn.com/tild3539-3963-4264-a237-613834663430/_kuharenko-491.jpg) center 30%/cover' },
  { name: 'Казань', date: 'Осень', link: '#', bg: 'url(https://static.tildacdn.com/tild3936-6264-4062-b461-623266346161/_dsc-425.jpg) center/cover' },
  { name: 'Воронеж', date: 'Осень', link: '#', bg: 'url(https://static.tildacdn.com/tild6361-6535-4538-a133-616663363366/_NSph_11102025-50.jpg) center/cover' },
]

const activeIdx = ref(0)
const animState = ref<'idle' | 'out' | 'in'>('idle')

const currentCity = computed(() => cities[activeIdx.value])
const currentBg = computed(() => cities[activeIdx.value].bg)

const contentClass = computed(() => ({
  'animating-out': animState.value === 'out',
  'animating-in': animState.value === 'in',
}))

function setActive(idx: number) {
  if (idx === activeIdx.value || animState.value !== 'idle') return
  animState.value = 'out'
  setTimeout(() => {
    activeIdx.value = idx
    animState.value = 'in'
    setTimeout(() => {
      animState.value = 'idle'
    }, 600)
  }, 350)
}

function handleRespond() {
  const link = currentCity.value.link
  if (link && link !== '#') window.open(link, '_blank')
}
</script>

<style scoped>
.cities {
  position: relative;
  padding: 40px 0 80px;
  overflow: hidden;
}

.cities__bg-curve {
  position: absolute;
  top: -1641px;
  left: -170px;
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

.cities__decor-ball {
  position: absolute;
  top: 15px;
  right: 0;
  width: 227px;
  z-index: 3;
}

.cities__inner {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.cities__card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(4px);
  border-radius: 50px;
  border: 5px solid #fff;
  padding: 52px 64px 60px;
}

.cities__title {
  font-family: 'Bounded', Arial, sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.55;
  margin-bottom: 24px;
}

.cities__title--blue {
  color: #176cff;
}

.cities__tabs {
  display: flex;
  gap: 14px;
  background: #3B7DFF;
  border-radius: 16px;
  padding: 10px 12px;
  overflow-x: auto;
  scrollbar-width: none;
}

.cities__tabs::-webkit-scrollbar { display: none; }

.cities__tab {
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
  transition: background 0.25s;
  color: #fff;
}

.cities__tab.active {
  background: rgba(255, 255, 255, 0.22);
}

.cities__tab:not(.active):hover {
  background: rgba(255, 255, 255, 0.1);
}

.cities__tab-city {
  font-family: 'Bounded', sans-serif;
  font-size: 20px;
  font-weight: 900;
  white-space: nowrap;
}

.cities__tab-date {
  font-size: 16px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
  margin-top: 2px;
  white-space: nowrap;
}

.cities__display {
  margin-top: 12px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  height: 416px;
  display: flex;
  flex-direction: column;
}

.cities__display-bg {
  position: absolute;
  inset: 0;
  transition: opacity 0.5s ease, transform 0.8s ease;
}

.cities__display-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.75) 100%);
}

.cities__display-content {
  position: relative;
  z-index: 1;
  padding: 28px 30px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cities__display-header {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.cities__display-city {
  font-family: 'Bounded', sans-serif;
  font-size: 40px;
  font-weight: 700;
  color: #fff;
  line-height: 1;
}

.cities__display-date-badge {
  font-family: 'Bounded', sans-serif;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  padding: 6px 16px;
  border-radius: 52px;
  background: rgba(255, 255, 255, 0.18);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(5px);
}

.cities__display-info {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cities__display-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  font-weight: 500;
}

.cities__display-row svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.cities__respond-btn {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  width: calc(100% - 24px);
  max-width: 976px;
  height: 68px;
  margin: auto auto 16px;
  padding: 0 8px 0 24px;
  border-radius: 52px;
  background: rgba(255, 255, 255, 0.65);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  transition: background 0.5s ease, transform 0.15s;
}

.cities__respond-btn:hover {
  background: rgba(255, 255, 255, 0.92);
}

.cities__respond-btn:active {
  transform: scale(0.99);
}

.cities__respond-text {
  font-family: 'Bounded', sans-serif;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #2C79FD;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  transition: color 0.5s, left 0.5s, transform 0.5s;
}

.cities__respond-btn:hover .cities__respond-text {
  left: 24px;
  transform: translateX(0);
}

.cities__respond-arrow {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 52px;
  background: rgba(44, 121, 253, 0.1);
  box-shadow: 0 0 0 1px rgba(44, 121, 253, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 8px;
  transition: background 0.5s, width 0.5s, box-shadow 0.5s;
}

.cities__respond-btn:hover .cities__respond-arrow {
  width: 80px;
  background: #2C79FD;
  box-shadow: 0 4px 16px rgba(44, 121, 253, 0.4);
}

.arrow-default {
  width: 32px;
  height: 32px;
  transition: opacity 0.4s, transform 0.5s;
}

.arrow-hover {
  width: 32px;
  height: 32px;
  position: absolute;
  opacity: 0;
  transition: opacity 0.4s, transform 0.5s;
}

.cities__respond-btn:hover .arrow-default {
  opacity: 0;
  transform: rotate(45deg);
}

.cities__respond-btn:hover .arrow-hover {
  opacity: 1;
  transform: rotate(45deg);
}

/* Animations */
.animating-in .cities__display-header {
  animation: slideIn 0.45s ease 0.1s both;
}
.animating-in .cities__display-info {
  animation: slideIn 0.45s ease 0.2s both, fadeIn 0.45s ease 0.2s both;
}

@keyframes slideIn {
  from { transform: translateY(14px); }
  to { transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ===== TABLET ===== */
@media (max-width: 960px) {
  .cities__card {
    padding: 32px;
    border-radius: 30px;
  }
  .cities__title {
    font-size: 28px;
  }
  .cities__display-city {
    font-size: 28px;
  }
  .cities__decor-ball {
    width: 140px;
    top: -20px;
  }
}

/* ===== MOBILE ===== */
@media (max-width: 479px) {
  .cities {
    padding: 20px 0 40px;
  }
  .cities__inner {
    padding: 0 12px;
  }
  .cities__card {
    padding: 20px 16px 24px;
    border-radius: 24px;
    border-width: 3px;
  }
  .cities__title {
    font-size: 20px;
    margin-bottom: 16px;
    line-height: 1.35;
  }
  .cities__tabs {
    gap: 8px;
    padding: 8px;
    border-radius: 12px;
  }
  .cities__tab {
    padding: 8px 12px;
    border-radius: 10px;
  }
  .cities__tab-city {
    font-size: 13px;
  }
  .cities__tab-date {
    font-size: 11px;
  }
  .cities__display {
    height: 300px;
    border-radius: 16px;
    margin-top: 8px;
  }
  .cities__display-content {
    padding: 16px;
  }
  .cities__display-city {
    font-size: 22px;
  }
  .cities__display-date-badge {
    font-size: 12px;
    padding: 4px 12px;
  }
  .cities__display-row {
    font-size: 12px;
  }
  .cities__display-row svg {
    width: 18px;
    height: 18px;
  }
  .cities__respond-btn {
    height: 52px;
    width: calc(100% - 16px);
    margin-bottom: 8px;
  }
  .cities__respond-text {
    font-size: 13px;
    letter-spacing: 1px;
  }
  .cities__respond-arrow {
    width: 40px;
    height: 40px;
  }
  .cities__decor-ball {
    width: 90px;
    top: -10px;
  }
}
</style>
