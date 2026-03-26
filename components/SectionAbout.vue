<template>
  <section id="about" class="about section-bg">
    <img class="about__bg-wave" src="https://static.tildacdn.com/tild3537-3638-4539-a630-366466373634/Vector_234246712.svg" alt="" />
    <img class="about__bg-curve1" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />
    <img class="about__bg-curve2" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />

    <div class="container about__inner">
      <div class="about__card">
        <h2 class="about__title">
          Демо-версия твоей карьеры
        </h2>
        <h2 class="about__title about__title--blue">
          в Совкомбанке
        </h2>

        <p class="about__desc">
          Представь, что ты уже в нашей команде! На один день стань нашим коллегой:
          пройди путь новичка и узнай, какое направление в мире финансовых технологий
          ближе именно тебе
        </p>

        <div class="about__cards">
          <div
            v-for="(card, idx) in cards"
            :key="idx"
            class="about__activity"
            :style="{ transform: `rotate(${card.rotate}deg)` }"
          >
            <div class="about__activity-header">
              <div class="about__activity-icons">
                <img :src="card.icon1" alt="" class="about__activity-icon" />
                <img :src="card.icon2" alt="" class="about__activity-icon" />
              </div>
              <img :src="card.badge" alt="" class="about__activity-badge" />
            </div>
            <div
              class="about__activity-color"
              :style="{ backgroundColor: card.color }"
            />
            <p class="about__activity-text" v-html="card.text" />
          </div>
        </div>

        <div class="about__photo-area">
          <div class="about__photo-card">
            <img
              src="https://static.tildacdn.com/tild3530-3864-4437-a535-346336633064/Frame_2147225033.png"
              alt=""
              class="about__photo-bg"
            />
            <img
              class="about__photo-person"
              src="https://static.tildacdn.com/tild3765-3263-4736-b639-306266366130/IMG_9419_4.png"
              alt=""
            />
            <div class="about__photo-label">
              <span>Хедлайнер вечера</span>
            </div>
            <img
              class="about__photo-name"
              src="https://static.tildacdn.com/tild3236-3431-4336-a135-303832323038/Group_2136140372.svg"
              alt="Максим Лутчак"
            />
          </div>
        </div>
      </div>

      <img class="about__decor-sphere" src="https://static.tildacdn.com/tild6330-6537-4763-b036-326463353134/Sphere-White-Glossy.png" alt="" />
      <img class="about__decor-ball" src="https://static.tildacdn.com/tild6334-3137-4237-a630-323265613962/Group_2136140137.png" alt="" />
    </div>
  </section>
</template>

<script setup lang="ts">
const cards = [
  {
    icon1: 'https://static.tildacdn.com/tild3264-6466-4036-b465-396362613131/37.svg',
    icon2: 'https://static.tildacdn.com/tild6535-3632-4639-b463-393137393864/38.svg',
    badge: 'https://static.tildacdn.com/tild3861-3764-4638-b366-666332363132/b09700de6ffdf3bf3164.png',
    color: 'rgba(82, 173, 255, 0.2)',
    rotate: -2,
    text: 'Проверь, под\u00a0какую профессию <span style="color:#3C8FDA">подходят твои навыки</span>, в\u00a0зоне интерактивов, и\u00a0получи мощный <span style="color:#3C8FDA">заряд мотивации</span> от\u00a0команды <span style="color:#3C8FDA">Совкомбанка</span> в\u00a0нашем лектории!',
  },
  {
    icon1: 'https://static.tildacdn.com/tild3862-6238-4663-b530-336530316132/39.svg',
    icon2: 'https://static.tildacdn.com/tild6464-3965-4861-a261-383837646634/43.svg',
    badge: 'https://static.tildacdn.com/tild3861-3764-4638-b366-666332363132/b09700de6ffdf3bf3164.png',
    color: '#f7d4d5',
    rotate: 2,
    text: '<span style="color:#FE5155">Задай вопрос </span>о\u00a0карьере главному зумеру социальных сетей <span style="color:#FE5155">Максиму Лутчаку </span>на\u00a0открытом микрофоне',
  },
  {
    icon1: 'https://static.tildacdn.com/tild6331-3337-4036-b030-303436303965/41.svg',
    icon2: 'https://static.tildacdn.com/tild3530-6537-4161-b036-616331336537/44.svg',
    badge: 'https://static.tildacdn.com/tild3861-3764-4638-b366-666332363132/b09700de6ffdf3bf3164.png',
    color: '#d8f3f9',
    rotate: -2,
    text: 'Определи, чей\u00a0<span style="color:#319AB3">диджей-сет </span>взорвёт зал\u00a0<span style="color:#319AB3">на\u00a0вечеринке</span>\u00a0— человека или\u00a0ИИ?',
  },
]
</script>

<style scoped>
.about {
  position: relative;
  padding: 0 0 80px;
  overflow: hidden;
}

.about__bg-wave {
  position: absolute;
  top: -868px;
  left: 50%;
  transform: translateX(-50%) rotate(153deg);
  width: 1712px;
  pointer-events: none;
  z-index: 0;
}

.about__bg-curve1 {
  position: absolute;
  top: -481px;
  left: -170px;
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

.about__bg-curve2 {
  position: absolute;
  top: 177px;
  left: -100px;
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

.about__inner {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.about__card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(4px);
  border-radius: 50px;
  border: 5px solid #fff;
  padding: 52px 64px 60px;
  position: relative;
}

.about__title {
  font-family: 'Bounded', Arial, sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.55;
  color: #1c1c1c;
}

.about__title--blue {
  color: #176cff;
}

.about__desc {
  font-size: 20px;
  font-weight: 500;
  line-height: 1.4;
  margin-top: 16px;
  max-width: 1073px;
}

.about__cards {
  display: flex;
  gap: 30px;
  margin-top: 50px;
}

.about__activity {
  flex: 1;
  background: #fff;
  border-radius: 32px;
  padding: 20px;
  position: relative;
  min-height: 287px;
}

.about__activity-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.about__activity-icons {
  display: flex;
  gap: -4px;
}

.about__activity-icon {
  width: 36px;
  height: 36px;
}

.about__activity-badge {
  width: 61px;
  height: 61px;
}

.about__activity-color {
  border-radius: 32px;
  height: 12px;
  width: 100%;
  margin-bottom: 16px;
}

.about__activity-text {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  color: #1c1c1c;
}

.about__photo-area {
  margin-top: 40px;
  position: relative;
}

.about__photo-card {
  background: #fff;
  border-radius: 32px;
  overflow: hidden;
  position: relative;
  height: 400px;
  background-image: url('https://static.tildacdn.com/tild3530-3864-4437-a535-346336633064/Frame_2147225033.png');
  background-size: cover;
  background-position: center;
}

.about__photo-bg {
  display: none;
}

.about__photo-person {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 767px;
  max-width: 70%;
}

.about__photo-label {
  position: absolute;
  top: 88px;
  left: 75px;
  background: #176cff;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 600;
  padding: 8px 28px;
  border-radius: 50px;
  transform: rotate(9deg);
}

.about__photo-name {
  position: absolute;
  bottom: 40px;
  left: 370px;
  width: 180px;
}

.about__decor-sphere {
  position: absolute;
  top: 276px;
  left: -26px;
  width: 107px;
  z-index: 3;
}

.about__decor-ball {
  position: absolute;
  top: 427px;
  right: -65px;
  width: 134px;
  z-index: 3;
}

/* ===== TABLET ===== */
@media (max-width: 960px) {
  .about__cards {
    flex-direction: column;
  }
  .about__card {
    padding: 32px;
    border-radius: 30px;
  }
  .about__title {
    font-size: 28px;
  }
  .about__activity {
    min-height: auto;
  }
  .about__activity:nth-child(n) {
    transform: rotate(0deg) !important;
  }
  .about__photo-label {
    top: 30px;
    left: 24px;
    font-size: 16px;
    padding: 6px 20px;
  }
  .about__photo-name {
    left: 24px;
    bottom: 24px;
    width: 140px;
  }
  .about__photo-card {
    height: 320px;
  }
  .about__decor-sphere,
  .about__decor-ball {
    display: none;
  }
}

/* ===== MOBILE ===== */
@media (max-width: 479px) {
  .about {
    padding-bottom: 40px;
  }
  .about__inner {
    padding: 0 12px;
  }
  .about__card {
    padding: 20px 16px 24px;
    border-radius: 24px;
    border-width: 3px;
  }
  .about__title {
    font-size: 20px;
    line-height: 1.4;
  }
  .about__desc {
    font-size: 14px;
    margin-top: 12px;
  }
  .about__cards {
    gap: 16px;
    margin-top: 24px;
  }
  .about__activity {
    padding: 16px;
    border-radius: 20px;
  }
  .about__activity-icon {
    width: 28px;
    height: 28px;
  }
  .about__activity-badge {
    width: 44px;
    height: 44px;
  }
  .about__activity-text {
    font-size: 13px;
  }
  .about__photo-card {
    height: 220px;
    border-radius: 20px;
  }
  .about__photo-area {
    margin-top: 24px;
  }
  .about__photo-label {
    top: 16px;
    left: 16px;
    font-size: 13px;
    padding: 5px 14px;
  }
  .about__photo-person {
    max-width: 60%;
  }
  .about__photo-name {
    left: 16px;
    bottom: 16px;
    width: 100px;
  }
}
</style>
