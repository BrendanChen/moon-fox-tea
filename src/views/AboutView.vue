<template>
  <div class="ft-container about-page">
    <section class="ft-panel story" aria-labelledby="about-title">
      <img
        src="../assets/images/products-image.jpg"
        alt=""
        class="story__img"
        width="1920"
        height="600"
        loading="lazy"
      />
      <div class="story__text">
        <p class="eyebrow">ABOUT FOX TEA</p>
        <h1 id="about-title">關於 FOX TEA</h1>
        <!-- 以下是示意文字，請改成你自己的品牌故事 -->
        <p>
          FOX TEA 相信，一杯好茶不需要繁複的儀式。我們走訪台灣各地茶區，
          挑選紅茶、烏龍與綠茶，讓你在家也能輕鬆泡出好味道。
        </p>
        <p>
          每一款茶都附上沖泡建議，從第一次泡茶的新手到老茶客，都能找到喜歡的那一杯。
        </p>
        <router-link to="/products" class="btn btn-primary mt-2"
          >逛逛茶品</router-link
        >
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.about-page {
  padding-top: var(--ft-space-4);
}
.story {
  overflow: hidden;
}
.story__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;

  @media (min-width: 768px) {
    aspect-ratio: 16 / 5;
  }
}
.story__text {
  max-width: 68ch;
  padding: var(--ft-space-5);

  @media (min-width: 768px) {
    padding: var(--ft-space-7);
  }

  h1 {
    margin-bottom: var(--ft-space-4);
    font-family: Georgia, 'Noto Serif TC', serif;
  }
  p {
    line-height: 1.9;
  }
}
.eyebrow {
  margin-bottom: var(--ft-space-1);
  color: var(--ft-gold);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}
</style>
