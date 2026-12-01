<script>
import TopNav from '@/components/TopNav.vue';
import LangSelector from '@/components/LangSelector.vue';
export default {
    components: { LangSelector, TopNav },
}
</script>

<template>
    <LangSelector />
    <div id="field"></div>
    <main>
        <TopNav />
        <div class="pageBody">
            <header>
                <h1 divClassString="h1">{{ $t("contact.title") }}</h1>
            </header>
            <div class="contactBox">
                <div class="contactRow">
                    <div>{{ $t("contact.phone") }}</div>
                    <div>{{ $t("contact.number") }}</div>
                </div>
                <div class="contactRow">
                    <div>Mail :</div>
                    <a href="mailto:contact@killiankvella.com">contact@killiankvella.com</a>
                </div>
            </div>
            <div class="iconLinkBox">
                <a class="large" href="https://linkedin.com/in/killian-k-vella-280490227" target="_blank">
                    <i class="fa-brands fa-linkedin"></i>
                </a>
                <a class="large" href="https://github.com/RichardGaming772" target="_blank">
                    <i class="fa-brands fa-github"></i>
                </a>
                <a class="large" href="https://codeberg.org/RichardGaming772" target="_blank">
                    <i class="fa-brands fa-codeberg"></i>
                </a>
            </div>
            <a :href="`/CV/${$i18n.locale === 'en' ? 'English' : 'French'}.pdf`" class="downloadButton"
                :download="`KVELLA_Killian_CV_${$i18n.locale === 'en' ? 'EN' : 'FR'}.pdf`">
                <div>{{ $t("contact.download") }}</div>
                <i class="fa-solid fa-download"></i>
            </a>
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

.contactBox {
    width: 30%;
    min-width: 250px;
}

.contactRow {
    display: flex;
    width: 100%;
    justify-content: space-between;
}

.downloadButton {
    font-size: medium;
    text-decoration: none;
    color: white;
    background-color: rgb(85, 85, 85, 0.5);
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 5px;
    padding: 5px;
    border-radius: 5px;
    cursor: pointer;
    transition: all ease 0.5s;
}

.downloadButton:hover {
    background-color: rgb(116, 116, 116, 0.5);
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
}

.large {
    font-size: xx-large;
}
</style>
