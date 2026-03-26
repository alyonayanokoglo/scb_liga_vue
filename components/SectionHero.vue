<template>
  <section class="hero section-bg">
    <img class="hero__bg-wave" src="https://static.tildacdn.com/tild3537-3638-4539-a630-366466373634/Vector_234246712.svg" alt="" />
    <img class="hero__bg-curve" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />

    <div class="container hero__container">
      <nav class="hero__nav">
        <div class="hero__nav-logo-wrap">
          <img
            class="hero__nav-logo"
            src="https://static.tildacdn.com/tild3239-6563-4231-b139-656363633737/Logo_Long_NEW.svg"
            alt="Совкомбанк Лига"
          />
        </div>

        <!-- Burger button (mobile) -->
        <button class="hero__burger" :class="{ open: menuOpen }" @click="menuOpen = !menuOpen">
          <span /><span /><span />
        </button>

        <!-- Nav links -->
        <div class="hero__nav-links" :class="{ open: menuOpen }">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            class="hero__nav-link"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </a>
        </div>
      </nav>

      <!-- Decorative elements -->
      <img class="hero__decor-person" src="https://static.tildacdn.com/tild3337-6462-4033-b033-366133663761/gf.png" alt="" />
      <img class="hero__decor-sphere-small" src="https://static.tildacdn.com/tild3033-3037-4064-a364-306235656532/Group_2136140218.png" alt="" />
      <img class="hero__decor-sphere-white" src="https://static.tildacdn.com/tild6663-3332-4863-b863-633764656464/Sphere-White-Glossy.png" alt="" />
      <img class="hero__decor-sphere-blue" src="https://static.tildacdn.com/tild6133-3338-4533-a533-376362386138/Group_2136140217.png" alt="" />
      <img class="hero__decor-photo-right" src="https://static.tildacdn.com/tild3039-6431-4165-b162-306432306136/photo.png" alt="" />

      <img
        class="hero__title-img"
        src="https://static.tildacdn.com/tild6133-3831-4230-b739-333035626234/Frame_2136140317.svg"
        alt="Совкомбанк Лига"
      />

      <div class="hero__subtitle-pill">
        <span class="hero__subtitle-text">
          Карьерный фест для тех, кто хочет
          <strong class="hero__subtitle-accent">примерить работу</strong> до офера
        </span>
      </div>

      <div class="hero__cta-wrap">
        <CtaButton text="откликнуться" @click="handleCta" />
      </div>

      <img
        class="hero__bottom-photo"
        src="https://static.tildacdn.com/tild3664-3632-4833-b235-323264353735/photo.png"
        alt=""
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)

const navLinks = [
  { label: 'О фесте', href: '#about' },
  { label: 'Города', href: '#cities' },
  { label: 'Программа', href: '#schedule' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
]

function handleCta() {
  window.open('#', '_blank')
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 801px;
  overflow: hidden;
  padding-bottom: 60px;
}

.hero__container {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.hero__bg-wave {
  position: absolute;
  top: -68px;
  left: 50%;
  transform: translateX(-50%) rotate(153deg);
  width: 1712px;
  pointer-events: none;
  z-index: 0;
}

.hero__bg-curve {
  position: absolute;
  top: 319px;
  left: 50%;
  transform: translateX(calc(-50% - 170px));
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

/* Nav */
.hero__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 33px 10px 0;
  position: relative;
  z-index: 10;
}

.hero__nav-logo-wrap {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 52px;
  padding: 10px 28px;
  backdrop-filter: blur(5px);
  flex-shrink: 0;
}

.hero__nav-logo {
  height: 32px;
  width: auto;
}

.hero__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  border-radius: 12px;
  z-index: 20;
}

.hero__burger span {
  display: block;
  width: 100%;
  height: 2px;
  background: #1c1c1c;
  border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
}

.hero__burger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.hero__burger.open span:nth-child(2) {
  opacity: 0;
}
.hero__burger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.hero__nav-links {
  display: flex;
  gap: 8px;
}

.hero__nav-link {
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #1c1c1c;
  padding: 13px 32px;
  border-radius: 29px;
  transition: background 0.25s;
}

.hero__nav-link:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* Decorative elements */
.hero__decor-person {
  position: absolute;
  top: 121px;
  left: -40px;
  width: 276px;
  z-index: 3;
}

.hero__decor-sphere-small {
  position: absolute;
  top: 99px;
  right: 65px;
  width: 60px;
  z-index: 3;
}

.hero__decor-sphere-white {
  position: absolute;
  top: 206px;
  right: 0;
  width: 100px;
  z-index: 3;
}

.hero__decor-sphere-blue {
  position: absolute;
  top: 513px;
  left: 58px;
  width: 121px;
  z-index: 3;
}

.hero__decor-photo-right {
  position: absolute;
  top: 359px;
  right: -80px;
  width: 366px;
  z-index: 3;
  border-radius: 20px;
}

.hero__title-img {
  display: block;
  margin: 100px auto 0;
  width: 679px;
  max-width: 90%;
  position: relative;
  z-index: 4;
}

.hero__subtitle-pill {
  margin: 40px auto 0;
  width: fit-content;
  max-width: 90%;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  border-radius: 50px;
  padding: 20px 55px;
  transform: rotate(-2deg);
  position: relative;
  z-index: 4;
}

.hero__subtitle-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: #1c1c1c;
  line-height: 1.4;
  text-align: center;
  display: block;
}

.hero__subtitle-accent {
  color: #176cff;
  font-weight: 700;
}

.hero__cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  position: relative;
  z-index: 5;
}

.hero__bottom-photo {
  display: block;
  margin: -40px auto 0;
  width: 760px;
  max-width: 90%;
  position: relative;
  z-index: 1;
  border-radius: 20px;
}

/* ===== TABLET ===== */
@media (max-width: 960px) {
  .hero__burger {
    display: flex;
  }

  .hero__nav-links {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(237, 246, 255, 0.97);
    backdrop-filter: blur(20px);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    z-index: 15;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s;
  }

  .hero__nav-links.open {
    opacity: 1;
    pointer-events: auto;
  }

  .hero__nav-link {
    font-size: 20px;
    padding: 14px 36px;
  }

  .hero__decor-person,
  .hero__decor-photo-right,
  .hero__decor-sphere-white,
  .hero__decor-sphere-small {
    display: none;
  }

  .hero__title-img {
    margin-top: 60px;
  }
}

/* ===== MOBILE ===== */
@media (max-width: 479px) {
  .hero {
    min-height: auto;
    padding-bottom: 30px;
  }

  .hero__nav {
    padding: 16px 0 0;
  }

  .hero__nav-logo-wrap {
    padding: 8px 16px;
  }

  .hero__nav-logo {
    height: 24px;
  }

  .hero__title-img {
    margin-top: 40px;
    width: 100%;
  }

  .hero__subtitle-pill {
    padding: 14px 20px;
    border-radius: 24px;
    margin-top: 24px;
    transform: rotate(0deg);
  }

  .hero__subtitle-text {
    font-size: 14px;
    line-height: 1.5;
  }

  .hero__cta-wrap {
    margin-top: 20px;
    padding: 0 16px;
  }

  .hero__bottom-photo {
    margin-top: -20px;
    border-radius: 16px;
  }

  .hero__decor-sphere-blue {
    width: 60px;
    top: auto;
    bottom: 100px;
    left: 10px;
  }

  .hero__container {
    padding: 0 12px;
  }
}
</style>
