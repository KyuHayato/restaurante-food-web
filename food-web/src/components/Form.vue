<template>
    <div class="container mt-4">
        <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
                <h5 class="mb-0">Cadastro de Turma e Tecnologias</h5>
            </div>

            <div class="card-body">
                <form @submit.prevent="enviarFormulario">

                    <!-- 1. Text & Textarea (Strings) -->
                    <div class="mb-3">
                        <label for="titulo" class="form-label fw-bold">Título (Text):</label>
                        <input type="text" id="titulo" class="form-control" v-model="titulo"
                            placeholder="Ex: Projeto Integrador" />
                    </div>

                    <div class="mb-3">
                        <label for="descricao" class="form-label fw-bold">Descrição (Textarea):</label>
                        <textarea id="descricao" class="form-control" rows="2" v-model="descricao"></textarea>
                    </div>

                    <!-- 2. Select / Dropdown (String única vinda do value) -->
                    <div class="mb-3">
                        <label for="curso" class="form-label fw-bold">Curso (Select):</label>
                        <select id="curso" class="form-select" v-model="curso">
                            <option value="Desenvolvimento de Sistemas">Desenvolvimento de Sistemas</option>
                            <option value="Redes">Redes</option>
                            <option value="Jogos Digitais">Jogos Digitais</option>
                        </select>
                    </div>

                    <!-- 3. Radio Buttons (String única entre várias opções) -->
                    <div class="mb-3">
                        <label class="form-label fw-bold d-block">Turno (Radio Buttons):</label>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" id="manha" value="Manhã" v-model="turno" />
                            <label class="form-check-label" for="manha">Manhã</label>
                        </div>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" id="tarde" value="Tarde" v-model="turno" />
                            <label class="form-check-label" for="tarde">Tarde</label>
                        </div>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" id="noite" value="Noite" v-model="turno" />
                            <label class="form-check-label" for="noite">Noite</label>
                        </div>
                    </div>

                    <!-- 4. Checkboxes (Array de múltiplas escolhas) -->
                    <div class="mb-4">
                        <label class="form-label fw-bold d-block">Tecnologias (Checkboxes):</label>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="checkbox" id="vue" value="Vue"
                                v-model="tecnologias" />
                            <label class="form-check-label" for="vue">Vue</label>
                        </div>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="checkbox" id="node" value="Node"
                                v-model="tecnologias" />
                            <label class="form-check-label" for="node">Node</label>
                        </div>

                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="checkbox" id="js" value="JS" v-model="tecnologias" />
                            <label class="form-check-label" for="js">JS</label>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-success">Salvar Dados</button>
                </form>
            </div>
        </div>

        <!-- Painel de visualização em tempo real da reatividade -->
        <div class="alert alert-secondary mt-4">
            <h6 class="fw-bold">Estado Reativo Atual (<code>data</code>):</h6>
            <pre class="mb-0">{{ { titulo, descricao, curso, turno, tecnologias } }}</pre>
        </div>
    </div>
</template>

<script>
export default {
    name: 'FormularioInputs',
    data() {
        return {
            // Text e Textarea iniciam como Strings
            titulo: '',
            descricao: 'String normal',

            // Select inicia com o 'value' da option selecionada por padrão
            curso: 'Redes',

            // Radio inicia com o 'value' do botão marcado por padrão
            turno: 'Noite',

            // Checkboxes múltiplos OBRIGATORIAMENTE precisam iniciar como Array
            tecnologias: ['Vue', 'JS']
        };
    },
    methods: {
        enviarFormulario() {
            // Os valores já estão sincronizados no 'this', prontos para envio (ex: Axios/Fetch)
            const payload = {
                titulo: this.titulo,
                descricao: this.descricao,
                curso: this.curso,
                turno: this.turno,
                tecnologias: this.tecnologias
            };

            console.log('Dados capturados:', payload);
            alert(`Curso: ${this.curso} | Turno: ${this.turno} | Techs: ${this.tecnologias.join(', ')}`);
        }
    }
};
</script>