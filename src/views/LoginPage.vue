<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Halaman Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Login</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-card>
        <ion-card-header>
          <ion-card-title>Silakan masuk menggunakan akun anda</ion-card-title>
        </ion-card-header>

        <!-- Username -->
        <ion-list>
          <ion-item>
            <ion-input label="Username" v-model="username" placeholder="Masukkan username">
              <ion-icon slot="start" name="person" aria-hidden="true"></ion-icon>
            </ion-input>
          </ion-item>
        </ion-list>

        <!-- Password -->
        <ion-list>
          <ion-item>
            <ion-input label="Password" type="password" v-model="pw" placeholder="Masukkan password">
              <ion-icon slot="start" name="lock-closed" aria-hidden="true"></ion-icon>
            </ion-input>
          </ion-item>
        </ion-list>

        <ion-button expand="block" color="primary" @click="handleLogin">
          Masuk
        </ion-button>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonCard, IonButton, IonList,
  IonItem, IonInput, IonIcon, IonCardHeader, IonCardTitle
} from '@ionic/vue';

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const username = ref('');
const pw = ref('');

// 🔥 Ganti dengan IP PC kamu
const API_URL = "http://192.168.0.47:3000/api/login";

const handleLogin = async () => {
  if (!username.value || !pw.value) {
    alert("Username dan password wajib diisi!");
    return;
  }

  try {
    const res = await axios.post(API_URL, {
      username: username.value,
      password: pw.value
    });

    if (res.data.success) {
      alert("Login berhasil!");
      localStorage.setItem("token", res.data.token);
      router.push("/tabs/tab1");
    } else {
      alert(res.data.message || "Login gagal");
    }

  } catch (err: any) {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      "Terjadi kesalahan koneksi";
    alert("Gagal login: " + message);
  }
};
</script>
