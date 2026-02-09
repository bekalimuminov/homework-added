import { defineStore } from "pinia";

export const auth = defineStore("auth", {
    state: () => ({
        username: 'isimsiz',
        isLogin: false,
    }),
    actions:{
        login (userPrompt){
            this.username = userPrompt;
            this.isLogin = true;
        }
    }
})