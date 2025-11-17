<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Data Posts</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tambah Data Post</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-list>
        <ion-item>
            <ion-input label="Post ID" v-model="postId"></ion-input>
        </ion-item>
        <ion-item>
            <ion-input label="Judul" v-model="judul"></ion-input>
        </ion-item>
        <ion-item>
            <ion-input label="Deskripsi" v-model="deskripsi"></ion-input>
        </ion-item>
        <ion-item>
            <ion-input label="User ID" v-model="userId"></ion-input>
        </ion-item>
        <ion-button @click="submitForm()">Simpan Data</ion-button>
      </ion-list>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonList, IonItem } from '@ionic/vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();

const postId = ref('');
const judul = ref('');
const deskripsi = ref('');
const userId = ref('');

const submitForm = async () => {
    const newPost = {
        title: judul.value,
        body: deskripsi.value,
        userId: userId.value
    };

    try {  // optional: balik ke halaman list
      await axios.post('http://localhost:3000/api/posts', newPost);   
      router.push('/tabs/tab1')
      } catch (err) {
      console.error(err)
      alert('Gagal menambahkan data!')
      }
};
</script>