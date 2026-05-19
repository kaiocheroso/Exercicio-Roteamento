import DiretorDetalhes from "@/views/DiretorDetalhes.vue";
import DiretoresLista from "@/views/DiretoresLista.vue";
import FilmeDetalhes from "@/views/FilmeDetalhes.vue";
import FilmesLista from "@/views/FilmesLista.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: "Diretores",
      path: "/",
      component: DiretoresLista,
    },
    {
      name: "Filmes",
      path: "/",
      component: FilmesLista,
    },
    {
      name: "DiretorDetalhes",
      path: "/diretores/:id",
      component: DiretorDetalhes,
    },
    {
      name: "FilmeDetalhes",
      path: "/filmes/:id",
      component: FilmeDetalhes,
    },
  ],
});

export default router;
