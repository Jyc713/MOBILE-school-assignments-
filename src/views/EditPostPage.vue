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
          <ion-title size="large">Ubah Data Post</ion-title>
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
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const route = useRoute();

const postId = ref('');
const judul = ref('');
const deskripsi = ref('');
const userId = ref('');

axios.get(`http://localhost:3000/posts/${route.params.id}`)
    .then(response => {
        const post = response.data;
        postId.value = post.id;
        judul.value = post.title;
        deskripsi.value = post.body;
        userId.value = post.userId;
    })
    .catch(error => {
        console.error('Error fetching post data:', error);
    });

const submitForm = () => {
    const postData = {
        id: postId.value,
        title: judul.value,
        body: deskripsi.value,
        userId: userId.value
    };

    axios.post(`http://localhost:3000/posts/${route.params.id}`, postData)
        .then(response => {
            console.log('Data berhasil disimpan:', response.data);
            router.push('/tabs/tab1'); // Kembali ke halaman utama setelah submit
        });
};
</script>