<template>
  <section class="locations section-bg">
    <img class="locations__bg-map" src="https://static.tildacdn.com/tild3837-3739-4164-a562-373134643435/Vector_234246712.svg" alt="" />
    <img class="locations__bg-curve" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />

    <div class="container locations__inner">
      <h2 class="locations__title">
        Чтобы пройти путь новичка –
        <br /><span class="locations__title--blue">исследуй локации</span> офиса
      </h2>

      <div class="locations__map-area">
        <img
          class="locations__map-svg"
          src="https://static.tildacdn.com/tild3965-6366-4131-b965-363830623634/photo.svg"
          alt="Карта офиса"
        />

        <div
          v-for="(loc, idx) in locations"
          :key="idx"
          class="locations__point"
          :class="`locations__point--${loc.id}`"
          :style="{ transform: `rotate(${loc.rotate}deg)` }"
        >
          <div class="locations__point-card">
            <div class="locations__point-badge" :style="{ backgroundColor: loc.color }">
              <img :src="loc.pinImg" alt="" class="locations__point-pin" />
            </div>
            <h3 class="locations__point-name">{{ loc.name }}</h3>
            <div v-if="loc.subtitle" class="locations__point-sub">
              <div class="locations__point-sub-shape">{{ loc.subtitle }}</div>
            </div>
            <p class="locations__point-desc">{{ loc.desc }}</p>
          </div>
        </div>
      </div>

      <img class="locations__decor-1" src="https://static.tildacdn.com/tild6231-6230-4539-a634-383464316335/37cb2e3ea26c635a90b0.png" alt="" />
      <img class="locations__decor-2" src="https://static.tildacdn.com/tild3866-3633-4836-b036-613064306631/203842ba5f84b167e724.png" alt="" />
      <img class="locations__decor-3" src="https://static.tildacdn.com/tild6634-3039-4038-b831-353961396161/photo.png" alt="" />
      <img class="locations__decor-4" src="https://static.tildacdn.com/tild3033-6161-4639-b562-623563303239/_1.png" alt="" />
      <img class="locations__decor-5" src="https://static.tildacdn.com/tild3534-3838-4935-b566-336165613435/a0049081b1d39fccab0b.png" alt="" />
      <img class="locations__decor-6" src="https://static.tildacdn.com/tild6362-6631-4463-b566-333266653439/943b192c791382e40e04.png" alt="" />
    </div>
  </section>
</template>

<script setup lang="ts">
const pinImg = 'https://static.tildacdn.com/tild6635-3330-4164-b836-353437356663/13582750_1Z_2103w019.png'

const locations = [
  {
    id: 'rest',
    name: 'Комната отдыха',
    subtitle: null,
    desc: 'Слышал, что любимое развлечение программистов в Совкомбанке — настольный теннис? Поставили это и другие игры, в которые играют наши коллеги на перерывах в игровой зоне',
    color: 'rgba(247, 212, 213, 0.2)',
    rotate: 2,
    pinImg,
  },
  {
    id: 'meeting',
    name: 'Переговорки',
    subtitle: null,
    desc: 'Запланируй 1–1 с рекрутером: вместе вы разберёте твои сильные стороны и наметите первые шаги в карьере',
    color: 'rgba(82, 173, 255, 0.2)',
    rotate: -2,
    pinImg,
  },
  {
    id: 'coffee',
    name: 'Кофе-пойнт',
    subtitle: 'Зона перекусов',
    desc: 'Говорят, 2/3 рабочего времени коллеги проводят именно здесь. И это не случайно: самые интересные разговоры завязываются за кофе и непринуждённым перекусом',
    color: 'rgba(49, 154, 179, 0.2)',
    rotate: -2,
    pinImg,
  },
  {
    id: 'lecture',
    name: 'Лекторий',
    subtitle: null,
    desc: 'Лекторий — наш аналог опенспейса: здесь случаются инсайты и кипят дискуссии. Залетай на экспертные лекции, вливайся в жаркие обсуждения, а в финале — оставайся на «стендап у кулера» от звёздного хедлайнера!',
    color: 'rgba(247, 212, 213, 0.2)',
    rotate: -2,
    pinImg,
  },
  {
    id: 'interactive',
    name: 'Интерактивы',
    subtitle: null,
    desc: 'Ищешь, где прокачать навыки и узнать, как работают в ИТ, финансах и продажах? В зоне интерактивов познакомишься с коллегами из разных банковских треков и попробуешь их рабочие задачи на себе',
    color: 'rgba(49, 154, 179, 0.2)',
    rotate: 2,
    pinImg,
  },
  {
    id: 'merch',
    name: 'Магазин мерча',
    subtitle: 'Магазин товаров',
    desc: 'Будь активным и зарабатывай карму — нашу местную валюту. Успей урвать лимитированные офисные аксессуары в нашем магазине',
    color: 'rgba(82, 173, 255, 0.2)',
    rotate: -2,
    pinImg,
  },
]
</script>

<style scoped>
.locations {
  position: relative;
  padding: 80px 0;
  overflow: hidden;
}

.locations__bg-map {
  position: absolute;
  top: 170px;
  left: 50%;
  transform: translateX(-50%);
  width: 1200px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.3;
}

.locations__bg-curve {
  position: absolute;
  bottom: -200px;
  left: 0;
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

.locations__inner {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.locations__title {
  font-family: 'Bounded', Arial, sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.4;
  padding-left: 44px;
}

.locations__title--blue {
  color: #176cff;
}

.locations__map-area {
  position: relative;
  margin-top: 60px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.locations__map-svg {
  display: none;
}

.locations__point {
  position: relative;
}

.locations__point-card {
  background: #fff;
  border-radius: 32px;
  padding: 24px;
  box-shadow: 2px 20px 21px rgba(101, 101, 101, 0.18);
  min-height: 240px;
  height: 100%;
}

.locations__point-badge {
  border-radius: 20px;
  padding: 14px;
  width: fit-content;
  margin-bottom: 12px;
}

.locations__point-pin {
  width: 60px;
  height: auto;
}

.locations__point-name {
  font-family: 'Bounded', Arial, sans-serif;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 4px;
}

.locations__point-sub {
  margin-bottom: 8px;
}

.locations__point-sub-shape {
  display: inline-block;
  font-family: 'Bounded', sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: #656565;
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid #656565;
}

.locations__point-desc {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  opacity: 0.8;
  margin-top: 8px;
}

/* Decorative images */
.locations__decor-1 {
  position: absolute;
  top: 260px;
  left: 34px;
  width: 238px;
  z-index: 3;
}

.locations__decor-2 {
  position: absolute;
  top: 240px;
  right: -40px;
  width: 263px;
  z-index: 3;
}

.locations__decor-3 {
  position: absolute;
  bottom: 100px;
  left: 90px;
  width: 232px;
  z-index: 3;
}

.locations__decor-4 {
  position: absolute;
  bottom: -30px;
  right: 0;
  width: 225px;
  z-index: 3;
}

.locations__decor-5 {
  position: absolute;
  bottom: 200px;
  right: 200px;
  width: 163px;
  z-index: 3;
}

.locations__decor-6 {
  position: absolute;
  bottom: 250px;
  right: 0;
  width: 141px;
  z-index: 3;
}

/* ===== TABLET ===== */
@media (max-width: 960px) {
  .locations__map-area {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  .locations__title {
    font-size: 28px;
    padding-left: 0;
  }
  .locations__point:nth-child(n) {
    transform: rotate(0deg) !important;
  }
  .locations__decor-1,
  .locations__decor-2,
  .locations__decor-3,
  .locations__decor-4,
  .locations__decor-5,
  .locations__decor-6 {
    display: none;
  }
}

/* ===== MOBILE ===== */
@media (max-width: 479px) {
  .locations {
    padding: 40px 0;
  }
  .locations__inner {
    padding: 0 12px;
  }
  .locations__title {
    font-size: 20px;
    line-height: 1.35;
  }
  .locations__title br {
    display: none;
  }
  .locations__map-area {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 30px;
  }
  .locations__point-card {
    padding: 16px;
    border-radius: 20px;
    min-height: auto;
    box-shadow: 1px 10px 16px rgba(101, 101, 101, 0.12);
  }
  .locations__point-pin {
    width: 44px;
  }
  .locations__point-badge {
    padding: 10px;
    border-radius: 14px;
    margin-bottom: 8px;
  }
  .locations__point-name {
    font-size: 18px;
  }
  .locations__point-sub-shape {
    font-size: 15px;
    padding: 6px 12px;
    border-radius: 14px;
  }
  .locations__point-desc {
    font-size: 14px;
    margin-top: 6px;
  }
}
</style>
