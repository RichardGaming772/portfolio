<script>
import TopNav from '@/components/TopNav.vue';
import LangSelector from '@/components/LangSelector.vue';
import pageData from '../assets/data/text.json';

export default {
    components: { LangSelector, TopNav },
    mounted() {
        let fontawesome = document.createElement('script')
        fontawesome.setAttribute('src', 'https://kit.fontawesome.com/4e62a5bed3.js')
        document.head.appendChild(fontawesome)
    },
    data() {
        return {
            articles: pageData,
        };
    },
}
</script>

<template>
    <LangSelector />
    <div id="field"></div>
    <main>
        <TopNav />
        <div class="pageBody">
            <header>
                <div class="h1">{{ $t("about.title") }}</div>
            </header>
            <div class="pageArticle">{{ $t("about.details") }}</div>
            <div class="pageArticle">{{ $t("about.interests") }}</div>
        </div>
    </main>
</template>

<style scoped>
main {
    min-height: 100%;
    justify-content: flex-start;
    overflow: auto;
}

html,
body {
    background-color: black;
    overscroll-behavior: auto;
}

.field {
    position: fixed;
}

body {
    background-color: black;
}

.pageArticle {
    width: 30%;
    text-align: justify;
    min-width: 250px;
}

.iconLinkBox {
    display: flex;
    flex-direction: row;
    gap: 50px;
}

a {
    text-decoration: none;
    color: white;
    font-size: xx-large;
}
</style>
