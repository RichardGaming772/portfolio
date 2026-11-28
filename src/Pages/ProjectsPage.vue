<script setup>
import TopNav from '@/components/TopNav.vue';
import LangSelector from '@/components/LangSelector.vue';

const projects = [{
    title: "Wewind",
    translationKey: "wewind",
    tech: ["nest", "sqlite"],
    type: "personal",
    images: [],
    imageType: "",
}, {
    title: "BudgeIt",
    translationKey: "budgeit",
    tech: ["nuxt", "nest", "postgres"],
    type: "personal",
    images: [],
    imageType: "",
}, {
    title: "A Puzzle A Day",
    translationKey: "puzzle",
    tech: ["node", "sqlite"],
    type: "personal",
    images: ["src/assets/imgs/Projects/Puzzle/MainPage.webp", "src/assets/imgs/Projects/Puzzle/VisPage.webp"],
    imageType: "long",
}, {
    title: "Grimouc Manager",
    translationKey: "grimouc",
    tech: ["node", "flutter", "postgres"],
    type: "personal",
    images: ["src/assets/imgs/Projects/GrimoucManager/PlayerPage.webp", "src/assets/imgs/Projects/GrimoucManager/SideBar.webp"],
    imageType: "tall",
}, {
    title: "ClubMed",
    translationKey: "clubmed",
    tech: ["laravel", "php", "postgres"],
    type: "uni",
    images: ["src/assets/imgs/Projects/ClubMed/RoomPage.webp", "src/assets/imgs/Projects/ClubMed/SearchPage.webp"],
    imageType: "long",
}, {
    title: "Ciné Saxel",
    translationKey: "cine",
    tech: ["php", "postgres"],
    type: "personal",
    images: ["src/assets/imgs/Projects/CineSaxel/SearchPage.webp", "src/assets/imgs/Projects/CineSaxel/IMDBInfoPage.webp"],
    imageType: "long",
}
]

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
    return `src/assets/imgs/Technologies/${techIcons[tech]}`;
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
            <div v-for="project in projects" class="projectBlock">
                <div class="imageBox">
                    <div :class="`projectImages ${project.imageType === 'tall' ? 'tallImages' : 'longImages'}`">
                        <!-- TODO: Use CSS nth instead of first/second image classes, if relevant -->
                        <img v-for="imageNumber in project.images.length" :src="project.images[imageNumber - 1]"
                            :class="`projImg ${imageNumber - 1 === 0 ? 'firstImage' : 'secondImage'}`">
                    </div>
                </div>
                <div class="projectBlockBody">
                    <div class="row">
                        <div class="projectName">{{ project.title }} - </div>
                        <div class="projDetails">{{ $t("projects.type." + project.type) }}</div>
                    </div>
                    <div class="projectDesc">{{ $t("projects." + project.translationKey) }}</div>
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
