<script>
export default {
    methods: {
        pageNav(route) {
            if (route == "/") {
                location.replace(route);
            } else {
                this.$router.push({
                    path: route
                });
            }
        },
        navString: function (text) {
            if (this.$route.path.substring(1) == text) {
                return "navItem currentNavItem";
            } else {
                return "navItem";
            }
        }
    }
}
</script>

<template>
    <div class="navBox">
        <nav>
            <div @click="pageNav('/')" class="navItem">{{ $t("nav.home") }}</div>
            <div @click="pageNav('/about')" v-bind:class="navString('about')">{{ $t("nav.about") }}</div>
            <div @click="pageNav('/projects')" v-bind:class="navString('projects')">{{ $t("nav.projects") }}</div>
            <div @click="pageNav('/contact')" v-bind:class="navString('contact')">{{ $t("nav.contact") }}</div>
        </nav>
    </div>
</template>

<style scoped>
nav {
    position: unset;
    transform: unset;
    height: fit-content;
    padding: 20px;
    padding-right: 70px;
    margin: 0;
    flex-wrap: wrap;
    justify-content: flex-start;
}

.navBox {
    width: 100%;
}
</style>
