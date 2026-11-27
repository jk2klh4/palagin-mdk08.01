<template>
  <div class="wrapper">
    <div class="sample">
      <form v-if="!formDone" @submit.prevent="sendForm">
        <div class="progress">
          <div class="progress-bar"></div>
        </div>
        <div>
          <app-input
            v-for="(field, i) in info"
            :key="i"
            :label="field.label"
            :value="field.value"
            :valid="field.valid"
            @updated="onInput(i, $event)"
          />
        </div>
        <button :disabled="!validForm" class="btn btn-primary">
          Send Data
        </button>
      </form>
    <vue-final-modal v-model="formDone">
      <table>
        <tbody>
          <tr v-for="(field, i) in info" :key="i">
            <td>{{ field.label }}</td>
            <td>{{ field.value }}</td>
          </tr>
        </tbody>
      </table>
    </vue-final-modal>
    </div>
  </div>
</template>

<script>
import AppInput from './components/AppInput.vue'
import {VueFinalModal} from 'vue-final-modal';

export default {
  components: {
    AppInput, VueFinalModal
  },
  computed: {
    validForm() {
      for (let i = 0; i < this.info.length; i++) {
        if (!this.info[i].valid) {
          return false
        }
      }
      return true
    }
  },
  data: () => ({
    info: [
      { label: 'Name', 
      value: '', 
      pattern: /^[a-zA-Z ]{2,30}$/ 
      },
      { label: 'Phone', 
      value: '', 
      pattern: /^[0-9]{7,14}$/
      },
      { label: 'Email', 
      value: '', 
      pattern: /.+/ 
      },
      { label: 'Some Field 1', 
      value: '', 
      pattern: /.+/ 
      },
      { label: 'Some Field 2', 
      value: '', 
      pattern: /.+/ 
      }
    ],
    formDone: false
  }),
  methods: {
    onInput(i, val) {
      let field = this.info[i]
      field.value = val.trim()
      field.activated = true
      field.valid = field.pattern.test(field.value)
    },
    sendForm() {
      if (this.validForm) {
        this.formDone = true
      }
    }
  },
  created() {
    this.info.forEach(field => {
      field.valid = false
      field.activated = false
    })
  }
}
</script>