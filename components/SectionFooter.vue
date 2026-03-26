<template>
  <footer id="contacts" class="footer">
    <div class="container footer__inner">
      <img
        class="footer__logo"
        src="https://static.tildacdn.com/tild3462-3031-4863-b133-656266376164/_1.svg"
        alt="Совкомбанк Лига"
      />
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 75px 20px;
  text-align: center;
  background-color: #edf6ff;
}

.footer__inner {
  display: flex;
  justify-content: center;
}

.footer__logo {
  max-width: 400px;
  width: 100%;
}

@media (max-width: 479px) {
  .footer {
    padding: 40px 16px;
  }
  .footer__logo {
    max-width: 240px;
  }
}
</style>
