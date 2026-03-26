<template>
  <section id="schedule" class="schedule section-bg">
    <img class="schedule__bg-curve" src="https://static.tildacdn.com/tild3834-3538-4763-a563-653334366665/Vector_234246713.svg" alt="" />
    <img class="schedule__decor" src="https://static.tildacdn.com/tild3033-6161-4639-b562-623563303239/_1.png" alt="" />

    <div class="container schedule__inner">
      <div class="schedule__card">
        <h2 class="schedule__title">
          Твои задачи <span class="schedule__title--blue">на день</span>
        </h2>

        <div class="schedule__tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            class="schedule__tab"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div
          v-for="tab in tabs"
          :key="tab.id"
          class="schedule__panel"
          :class="{ active: activeTab === tab.id }"
        >
          <div
            v-for="(task, idx) in tab.tasks"
            :key="idx"
            class="schedule__row"
          >
            <span class="schedule__time" :style="{ transform: `rotate(${idx % 2 === 0 ? -2 : 2}deg)` }">
              <img :src="task.timeImg" :alt="task.time" class="schedule__time-img" />
            </span>
            <div class="schedule__task" :class="{ 'schedule__task--photo': task.photo }">
              <div class="schedule__task-body">
                <div class="schedule__task-name" v-html="task.name" />
                <div v-if="task.desc" class="schedule__task-desc">{{ task.desc }}</div>
              </div>
              <div v-if="task.badge" class="schedule__task-badge">
                {{ task.badge }}
              </div>
              <img v-if="task.photo" :src="task.photo" alt="" class="schedule__task-photo" />
            </div>
          </div>
        </div>

        <div class="schedule__cta-wrap">
          <CtaButton text="откликнуться" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('all')

const tabs = [
  {
    id: 'all',
    label: 'Все задачи',
    tasks: [
      {
        time: '16:00-17:00',
        timeImg: 'https://static.tildacdn.com/tild3761-6138-4639-b938-646533366536/photo.svg',
        name: 'Регистрация',
        desc: 'Получай план онбординга и осваивайся на местности',
      },
      {
        time: '17:00-20:00',
        timeImg: 'https://static.tildacdn.com/tild3761-6138-4639-b938-646533366536/photo.svg',
        name: 'Лекторий',
        desc: 'Погружайся в знания с экспертами, получай полезные советы и практические навыки',
      },
      {
        time: '20:00-21:30',
        timeImg: 'https://static.tildacdn.com/tild6237-3564-4631-b566-316435653966/photo.svg',
        name: 'Стендап у кулера<br>от Максима Лутчака',
        desc: 'На открытом микрофоне разгоним самые животрепещущие карьерные темы',
        photo: 'https://static.tildacdn.com/tild3365-3133-4435-b539-333736326635/Frame_2136140278.png',
      },
      {
        time: '21:30-22:30',
        timeImg: 'https://static.tildacdn.com/tild3432-6132-4563-b061-653730633566/photo.svg',
        name: 'Битва диджеев',
        desc: 'Вечеринка, потому что первый «рабочий день» нужно отметить!',
      },
    ],
  },
  {
    id: 'lectorium',
    label: 'Лекторий',
    tasks: [
      {
        time: '17:00-17:30',
        timeImg: 'https://static.tildacdn.com/tild3462-3031-4863-b133-656266376164/_1.svg',
        name: 'Лекция 1:',
        badge: 'на согласовании\nу руководителя',
      },
      {
        time: '18:00-18:40',
        timeImg: 'https://static.tildacdn.com/tild6566-3762-4966-b438-366430373331/_2.svg',
        name: 'Лекция 2:',
        badge: 'на согласовании\nу руководителя',
      },
      {
        time: '18:40-19:20',
        timeImg: 'https://static.tildacdn.com/tild3739-3730-4837-b131-313737643433/_3.svg',
        name: 'Лекция 3:',
        badge: 'на согласовании\nу руководителя',
      },
      {
        time: '20:00-21:30',
        timeImg: 'https://static.tildacdn.com/tild6237-3564-4631-b566-316435653966/photo.svg',
        name: 'Стендап у кулера<br>от Максима Лутчака',
        desc: 'На открытом микрофоне разгоним самые животрепещущие карьерные темы',
        photo: 'https://static.tildacdn.com/tild3365-3133-4435-b539-333736326635/Frame_2136140278.png',
      },
    ],
  },
  {
    id: 'coworking',
    label: 'Коворкинг',
    tasks: [
      {
        time: '17:00-21:00',
        timeImg: 'https://static.tildacdn.com/tild6332-3939-4339-b564-656637646565/_.svg',
        name: 'Карьерные консультации',
        desc: 'На 1:1 с рекрутером построй свой карьерный маршрут',
      },
      {
        time: '17:00-21:00',
        timeImg: 'https://static.tildacdn.com/tild3732-3239-4566-a632-643032316232/____.svg',
        name: 'Знакомство с командами банка',
        desc: 'Узнай, чем занимаются коллеги из других команд и попробуй их рабочие таски на себе',
      },
      {
        time: '17:00-21:00',
        timeImg: 'https://static.tildacdn.com/tild3864-3231-4162-b765-336535303161/_.svg',
        name: 'Игровая зона',
        desc: 'Отдых, спорт, движ — перезагружайся и продолжай свой первый рабочий день',
      },
    ],
  },
]
</script>

<style scoped>
.schedule {
  position: relative;
  padding: 0 0 80px;
  overflow: hidden;
}

.schedule__bg-curve {
  position: absolute;
  top: -255px;
  left: 0;
  width: 880px;
  pointer-events: none;
  z-index: 0;
}

.schedule__decor {
  position: absolute;
  top: -124px;
  right: 0;
  width: 225px;
  z-index: 3;
}

.schedule__inner {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.schedule__card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(4px);
  border-radius: 50px;
  border: 5px solid #fff;
  padding: 52px 64px 60px;
}

.schedule__title {
  font-family: 'Bounded', Arial, sans-serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.55;
  margin-bottom: 24px;
}

.schedule__title--blue {
  color: #176cff;
}

.schedule__tabs {
  display: flex;
  gap: 14px;
  background: #3B7DFF;
  border-radius: 16px;
  padding: 10px 12px;
  width: fit-content;
  margin-bottom: 12px;
  overflow-x: auto;
  scrollbar-width: none;
}

.schedule__tabs::-webkit-scrollbar { display: none; }

.schedule__tab {
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 12px;
  font-family: 'Bounded', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  transition: background 0.25s;
}

.schedule__tab.active {
  background: rgba(255, 255, 255, 0.22);
}

.schedule__tab:not(.active):hover {
  background: rgba(255, 255, 255, 0.1);
}

.schedule__panel {
  display: none;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border-radius: 24px;
  background: #fff;
  animation: panelFadeIn 0.35s ease;
}

.schedule__panel.active {
  display: flex;
}

@keyframes panelFadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.schedule__row {
  display: flex;
  align-items: center;
  gap: 0;
}

.schedule__time {
  flex-shrink: 0;
  width: 263px;
  height: 102px;
  background: #176CFF;
  padding: 0 24px;
  border-radius: 1000px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
}

.schedule__time-img {
  width: 100%;
  max-width: 230px;
  height: auto;
  max-height: 72px;
  object-fit: contain;
}

.schedule__task {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-left: -24px;
  padding: 24px 32px 24px 36px;
  border: 1px solid #176CFF;
  border-radius: 32px;
  background: rgba(23, 108, 255, 0.05);
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 1;
  min-height: 102px;
}

.schedule__task--photo {
  background: #F3F7FF;
  border-radius: 40px;
  min-height: 152px;
  padding-right: 32px;
}

.schedule__task-body {
  flex: 1;
  min-width: 0;
}

.schedule__task-name {
  font-family: 'Bounded', sans-serif;
  font-size: 21px;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.2;
}

.schedule__task-desc {
  font-size: 15px;
  font-weight: 500;
  margin-top: 4px;
  line-height: 1.4;
}

.schedule__task-badge {
  flex-shrink: 0;
  position: relative;
  background: #FFF8C5;
  font-size: 13px;
  font-weight: 600;
  padding: 10px 14px;
  border-radius: 4px;
  line-height: 1.3;
  text-align: center;
  box-shadow: 2px 2px 6px rgba(0,0,0,0.08);
  transform: rotate(-1deg);
  white-space: pre-line;
}

.schedule__task-badge::before {
  content: '\U0001F4CC';
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
}

.schedule__task-photo {
  width: 285px;
  height: 152px;
  border-radius: 40px;
  object-fit: cover;
  position: absolute;
  right: 0;
  top: 0;
  flex-shrink: 0;
}

.schedule__task--photo .schedule__task-body {
  padding-right: 260px;
}

.schedule__cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

/* ===== TABLET ===== */
@media (max-width: 960px) {
  .schedule__card {
    padding: 32px;
    border-radius: 30px;
  }
  .schedule__title {
    font-size: 28px;
  }
  .schedule__time {
    width: 200px;
    height: 78px;
  }
  .schedule__task-photo {
    display: none;
  }
  .schedule__task--photo .schedule__task-body {
    padding-right: 0;
  }
  .schedule__task--photo {
    min-height: auto;
  }
  .schedule__decor {
    width: 140px;
  }
}

/* ===== MOBILE ===== */
@media (max-width: 479px) {
  .schedule {
    padding-bottom: 40px;
  }
  .schedule__inner {
    padding: 0 12px;
  }
  .schedule__card {
    padding: 20px 16px 24px;
    border-radius: 24px;
    border-width: 3px;
  }
  .schedule__title {
    font-size: 20px;
    margin-bottom: 16px;
  }
  .schedule__tabs {
    width: 100%;
    gap: 6px;
    padding: 6px;
    border-radius: 12px;
    margin-bottom: 8px;
  }
  .schedule__tab {
    font-size: 13px;
    padding: 8px 10px;
    border-radius: 8px;
  }
  .schedule__panel {
    padding: 12px;
    border-radius: 16px;
    gap: 10px;
  }
  .schedule__row {
    flex-direction: column;
    gap: 0;
  }
  .schedule__time {
    width: 100%;
    height: 52px;
    border-radius: 16px 16px 0 0;
    padding: 0 16px;
    transform: none !important;
  }
  .schedule__time-img {
    max-width: 180px;
    max-height: 40px;
  }
  .schedule__task {
    margin-left: 0;
    border-radius: 0 0 16px 16px;
    border-top: none;
    flex-wrap: wrap;
    padding: 12px;
    gap: 10px;
    min-height: auto;
  }
  .schedule__task--photo {
    border-radius: 0 0 16px 16px;
  }
  .schedule__task-name {
    font-size: 14px;
  }
  .schedule__task-desc {
    font-size: 13px;
  }
  .schedule__task-badge {
    font-size: 11px;
    padding: 8px 10px;
  }
  .schedule__cta-wrap {
    padding: 0 4px;
  }
  .schedule__decor {
    width: 100px;
    top: -60px;
  }
}
</style>
