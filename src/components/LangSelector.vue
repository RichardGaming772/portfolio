<script>
const options = ["fr", "en"]
export default {
  mounted() {
    const preset = localStorage.lang;
    if (options.includes(preset)) {
      this.$i18n.locale = preset;
      return;
    }

    const preferenceLang =
      route.query?.lang || new Intl.Locale(navigator.language).language;
    const res = options.includes(preferenceLang) ? preferenceLang : options[0];
    localStorage.lang = res;
    this.$i18n.locale = res;
  },
  methods: {
    langSwitch() {
      const lang = this.$i18n.locale;
      if (lang === "fr") this.$i18n.locale = 'en';
      else this.$i18n.locale = 'fr';
      localStorage.lang = this.$i18n.locale;
    }
  }
}
</script>

<template>
  <div id="langSelect" @click="langSwitch()">
    <img v-if="$i18n.locale === 'fr'" src="https://cdn-icons-png.flaticon.com/512/197/197560.png" width="20px"
      height="20px">
    <img v-else-if="$i18n.locale === 'en'" src="https://cdn-icons-png.flaticon.com/512/197/197374.png" width="20px"
      height="20px">
  </div>
</template>
