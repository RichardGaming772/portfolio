<script setup>
import TopNav from '@/components/TopNav.vue';
import LangSelector from '@/components/LangSelector.vue';
import { useRoute } from 'vue-router';
import projects from "../assets/data/projects.json";

const route = useRoute();

const key = route.params.key;

const project = projects[key];

const techIcons = {
    nuxt: "nuxtjs.svg",
    flutter: "flutter.webp",
    nest: "nestjs.svg",
    postgres: "postgres.webp",
    sqlite: "sqlite.webp",
    laravel: "laravel.webp",
    php: "php.webp",
    node: "node.webp",
    vue: "vue.svg"
}

function getTechIcon(tech) {
    const icon = techIcons[tech];
    if (!icon) return;
    return `/src/assets/imgs/Technologies/${techIcons[tech]}`;
}
</script>

<template>
    <LangSelector />
    <div id="field"></div>
    <main>
        <TopNav />
        <div v-if="!project" class="pageBody">TMP: Project Not Found</div>
        <div v-else class="pageBody">
            <header>
                <h1>{{ project.title }}</h1>
                <div class="subtitle">{{ $t("projects.type." + project.type) }}</div>
            </header>
            <div class="projectBlock">
                <div class="imageBox">
                    <div :class="`projectImages ${project.imageType === 'tall' ? 'tallImages' : 'longImages'}`">
                        <!-- TODO: Use CSS nth instead of first/second image classes, if relevant -->
                        <img v-for="imageNumber in project.images.length" :src="project.images[imageNumber - 1]"
                            :class="`projImg ${imageNumber - 1 === 0 ? 'firstImage' : 'secondImage'}`">
                    </div>
                </div>
                <div class="projectBlockBody">
                    <div class="projectDesc">{{ $t("projects." + key) }}</div>
                    <div class="tagList">
                        <div v-for="tag in project.tags" class="tag">{{ tag }}</div>
                    </div>
                    <div class="projectTechnos">
                        <img v-for="tech in project.tech" :src="getTechIcon(tech)" height="50px">
                    </div>
                </div>
            </div>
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

.projectDesc {
    text-align: justify;
    font-size: small;
}

.subtitle {
    text-align: center;
}

.projectImages {
    width: 100%;
    position: relative;
    vertical-align: middle;
    display: flex;
    height: 100%;
}

.field {
    position: fixed;
}

.row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 5px;
}


.tag {
    background-color: rgb(85, 85, 85, 0.5);
    color: white;
    padding: 2px 8px 2px 8px;
    border-radius: 8px;
    white-space: nowrap;
}

.tagList {
    display: flex;
    gap: 5px;
    overflow-x: hidden;
}

.projectTechnos {
    padding-top: 20px;
    border-top: solid 1px rgba(255, 255, 255, 0.5);
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
}

.projectBlock {
    display: grid;
    grid-template-columns: 40% 1fr;
    width: 30%;
    margin-bottom: 20px;
    padding-bottom: 2%;
}


.projImg {
    position: absolute;
    top: 0;
    width: 60%;
    border-radius: 5px;
    transition: all ease 1s;
    border: white 1px solid;
}

.longImages .projImg {
    width: 75%;
}

.firstImage {
    left: 0;
    transform: rotate(-2deg);
    z-index: 1;
}

.secondImage {
    left: 30%;
    transform: rotate(2deg);
}

.longImages .secondImage {
    top: 40%;
    left: 10%;
    transform: rotate(2deg);
}

.projImg:hover {
    transform: scale(1.5);
    z-index: 10;
}

.longImages .projImg:hover {
    transform: scale(2);
    z-index: 10;
}

.projectBlockBody {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 20px;
}

.imageBox {
    display: flex;
    align-items: center;
}

.projectName {
    font-size: large;
    font-weight: bold;
}

.projDetails {
    font-size: small;
}

@media screen and (max-width: 650px) {
    .projectBlock {
        width: 90%;
    }

    .projImg:hover {
        transform: scale(2) translateX(20px);
        z-index: 10;
    }

    .longImages .projImg:hover {
        transform: scale(2.5) translateX(35%);
        z-index: 10;
    }
}

@media screen and (max-width: 1150px) and (min-width: 650px) {
    .projectBlock {
        width: 50%;
    }
}
</style>
