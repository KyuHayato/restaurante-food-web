<template>
  <div>
    <label for="message">Message:</label>
    <h2>{{ message.toLowerCase() }}</h2>
    <input id="message" type="text" v-model.lazy="message" />
    <h2>Numero: {{ count }}</h2>
    <div style="margin-bottom: 20px;">
      <button @click="contar">+1</button>
      <button @click="this.count--">-1</button>
    </div>
    <div v-if="show">
      <h1>Vejo o conteudo!</h1>
    </div>
    <div v-else>
      <h3>O conteudo não deveria ser visto!</h3>
    </div>
    <button @click="showDiv">{{ labelButton }}</button>

    <ButtonVue/>
    <ButtonVue/>
    <ButtonVue/>
    <ButtonVue/>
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
      show: false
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