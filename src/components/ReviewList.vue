<template>
  <div class="review-list">
    <h3>{{ title }}</h3>
    <article v-for="review in reviews" :key="review.id" class="review-item">
      <div>
        <div class="review-name-row">
          <strong>{{ review[nameKey] }}</strong>
          <span v-if="review.cancelled" class="cancelled-tag">（订单已取消，不计入统计）</span>
        </div>
        <span>{{ review.score }} ★ · {{ review.date }}</span>
      </div>
      <p>{{ review.text }}</p>
    </article>
    <p v-if="!reviews.length" class="muted-row">暂无评价</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  reviews: {
    type: Array,
    required: true,
  },
  nameKey: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.review-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cancelled-tag {
  border-radius: 999px;
  background: #fef2e6;
  color: #8a4a00;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
}
</style>
