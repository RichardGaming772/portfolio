<script setup>
import TopNav from '@/components/TopNav.vue';
import LangSelector from '@/components/LangSelector.vue';
import projects from "../assets/data/projects.json";

const techIcons = {
    nuxt: "nuxtjs.svg",
    flutter: "flutter.webp",
    nest: "nestjs.svg",
    postgres: "postgres.webp",
    sqlite: "sqlite.webp",
    laravel: "laravel.webp",
    php: "php.webp",
    node: "node.webp"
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
        <div class="pageBody">
            <header>
                <h1>{{ $t("nav.projects") }}</h1>
            </header>
            <div class="projectList">
                <div v-for="[key, project] in Object.entries(projects)" class="projectBlock">
                    <div class="projectName">{{ project.title }}</div>
                    <img :src="project.images[0]" />
                    <div class="tagList">
                        <div v-for="tag in project.tags" class="tag">{{ tag }}</div>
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
    padding-bottom: 10px;
    padding-top: 10px;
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
}

.tagList {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
}

.projectList {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
    max-width: 60%;
    margin: 0 auto;
}

.projectBlock {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 10px;
    width: 250px;
    height: 200px;
    background-color: rgba(85, 85, 85, 0.125);
    border-radius: 8px;
    scale: 1;
    transition: scale ease 0.5s;
}

.projectBlock:hover {
    cursor: pointer;
    scale: 1.12;
}

.projectBlock img {
    border-radius: 5px;
    width: 100%;
    flex: 1;
    overflow: hidden;
    object-fit: cover;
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
</style>
