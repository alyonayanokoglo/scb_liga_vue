<template>
  <button class="cta-btn" @click="$emit('click')">
    <span class="cta-btn__text">{{ text }}</span>
    <span class="cta-btn__arrow">
      <svg class="arrow-default" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M24.7435 19.1388L24.7435 6.25638L18.2027 12.8313C20.5908 10.4305 24.69 12.1039 24.7157 15.4901L24.7435 19.1388Z" :fill="arrowColor"/>
        <path d="M24.7435 6.25638L16.1552 6.25638L11.861 6.25638L15.4885 6.26951C18.9052 6.28188 20.6123 10.409 18.2027 12.8313L24.7435 6.25638Z" :fill="arrowColor"/>
        <path d="M5.99748 25.0024L18.2027 12.8313M24.7435 6.25638L16.1552 6.25638L11.861 6.25638M24.7435 6.25638L24.7435 19.1388M24.7435 6.25638L18.2027 12.8313M7.56686 6.25638L11.861 6.25638M24.7435 23.433V19.1388M11.861 6.25638L15.4885 6.26951C18.9052 6.28188 20.6123 10.409 18.2027 12.8313M24.7435 19.1388L24.7157 15.4901C24.69 12.1039 20.5908 10.4305 18.2027 12.8313" :stroke="arrowColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg class="arrow-hover" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M24.7435 19.1388L24.7435 6.25638L18.2027 12.8313C20.5908 10.4305 24.69 12.1039 24.7157 15.4901L24.7435 19.1388Z" :fill="hoverArrowColor"/>
        <path d="M24.7435 6.25638L16.1552 6.25638L11.861 6.25638L15.4885 6.26951C18.9052 6.28188 20.6123 10.409 18.2027 12.8313L24.7435 6.25638Z" :fill="hoverArrowColor"/>
        <path d="M5.99748 25.0024L18.2027 12.8313M24.7435 6.25638L16.1552 6.25638L11.861 6.25638M24.7435 6.25638L24.7435 19.1388M24.7435 6.25638L18.2027 12.8313M7.56686 6.25638L11.861 6.25638M24.7435 23.433V19.1388M11.861 6.25638L15.4885 6.26951C18.9052 6.28188 20.6123 10.409 18.2027 12.8313M24.7435 19.1388L24.7157 15.4901C24.69 12.1039 20.5908 10.4305 18.2027 12.8313" :stroke="hoverArrowColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  text?: string
  variant?: 'red' | 'glass'
  arrowColor?: string
  hoverArrowColor?: string
}>(), {
  text: 'откликнуться',
  variant: 'red',
  arrowColor: '#fff',
  hoverArrowColor: '#FF4B5A',
})

defineEmits(['click'])
</script>

<style scoped>
.cta-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 363px;
  max-width: 100%;
  height: 68px;
  padding: 0;
  border-radius: 100px;
  background: rgba(254, 81, 85, 0.9);
  outline: 1px #CF2428 solid;
  outline-offset: -1px;
  border: none;
  cursor: pointer;
  box-sizing: border-box;
  transition: background 0.5s ease, transform 0.15s;
}

.cta-btn:hover {
  background: rgba(254, 81, 85, 1);
}

.cta-btn:active {
  transform: scale(0.99);
}

.cta-btn__text {
  font-family: 'Bounded', sans-serif;
  font-size: 20px;
  font-weight: 466;
  text-transform: uppercase;
  line-height: 24px;
  color: #fff;
  white-space: nowrap;
  position: absolute;
  left: 44px;
}

.cta-btn__arrow {
  width: 64px;
  height: 60px;
  flex-shrink: 0;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: absolute;
  right: 4px;
  transition: background 0.5s ease, width 0.5s ease;
}

.cta-btn:hover .cta-btn__arrow {
  width: 80px;
  background: #fff;
}

.arrow-default {
  width: 32px;
  height: 32px;
  transition: opacity 0.4s ease, transform 0.5s ease;
}

.arrow-hover {
  width: 32px;
  height: 32px;
  position: absolute;
  opacity: 0;
  transform: rotate(0deg);
  transition: opacity 0.4s ease, transform 0.5s ease;
}

.cta-btn:hover .arrow-default {
  opacity: 0;
  transform: rotate(45deg);
}

.cta-btn:hover .arrow-hover {
  opacity: 1;
  transform: rotate(45deg);
}

@media (max-width: 479px) {
  .cta-btn {
    width: 100%;
    height: 56px;
  }
  .cta-btn__text {
    font-size: 16px;
    left: 24px;
  }
  .cta-btn__arrow {
    width: 48px;
    height: 48px;
  }
}
</style>
