<template>
  <div>
    <label for="message">Message:</label>
    <h2>{{ message.toLowerCase() }}</h2>
    <input id="message" type="text" v-model.lazy="message" />
    <input type="text" :placeholder="message" id="">
    <h2>Numero: {{ count }}</h2>
    <div style="margin-bottom: 20px;">
      <button @click="contar">+1</button>
      <button @click="this.count--">-1</button>
    </div>
    <div>
      <input type="text" v-model.lazy="image" id="" placeholder="Insira uma URL">
      <h3>{{ image }}</h3>
      <img v-bind:src="image" alt="">
    </div>
    <div v-show="show">
      <h1>Vejo o conteudo!</h1>
    </div>
    <p :class="{ sucesso: cadastroFlag, erro: !cadastroFlag }">A mensagem é um sucesso!</p>
    <!-- <div>
      <h3>O conteudo não deveria ser visto!</h3>
    </div> -->
    <button @click="cadastroFlag = !cadastroFlag"> Mensagem </button>
    <button @click="showDiv">{{ labelButton }}</button>

    <div>
      <ol>
        <li v-for="fruta in frutas" :key="fruta.id">
          {{ fruta.nome }}
        </li>
      </ol>
    </div>
    <!-- <ButtonVue />
    <ButtonVue />
    <ButtonVue />
    <ButtonVue /> -->
  </div>
</template>
<script>
import ButtonVue from '../src/components/ButtonVue.vue'
export default {
  components: {
    ButtonVue
  },
  data() {
    return {
      message: "Teste",
      count: 0,
      labelButton: "Mostrar",
      show: false,
      image: "",
      cadastroFlag: false,
      frutas: [{
        id: 1,
        nome: "Banana"
      }, {
        id: 2,
        nome: "Maça"
      }, {
        id: 3,
        nome: "Morango"
      }
      ]
    }
  },
  methods: {
    contar() {
      this.count++
    },
    showDiv() {
      this.show = !this.show
      if (this.show) {
        this.labelButton = "Ocultar"
      } else {
        this.labelButton = "Mostrar"
      }
    }
  }
}
</script>
<style>
.sucesso {
  background-color: green;
  border-radius: 25px;
  padding: 10px;
  color: white;
}

.erro {
  background-color: red;
  border-radius: 25px;
  padding: 10px;
  color: rgb(210, 201, 201);
}
</style>