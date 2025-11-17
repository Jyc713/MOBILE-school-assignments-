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
          <ion-title size="large">Data Posts</ion-title>
        </ion-toolbar>
      </ion-header>
  <ion-button @click="go('/tabs/create')">Tambah Data</ion-button>

      <ion-card v-for="post in posts" :key="post.id">
        <ion-card-header>
          {{ post.id }}
          <ion-card-title>{{ post.title }}</ion-card-title>
        </ion-card-header>

        <ion-card-content>
          {{ post.body }}
        </ion-card-content>
          <ion-button fill="clear" color="success" @click="go(`/tabs/edit/${post.id}`)">Ubah</ion-button>
          <ion-button fill="clear" color="danger" @click="deletePost (post.id)">Hapus</ion-button>
      </ion-card>

  <ion-button @click="go('/tabs/create')">Tambah Data</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonButton, IonCardHeader, IonCardContent, IonCardTitle } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';

import { useRouter } from 'vue-router';
import CreatePostPage from './CreatePostPage.vue';
const router = useRouter();
const go = (path: string) => router.push(path);
import axios from 'axios';
import { ref, onMounted, onActivated} from 'vue';

const posts = ref<any[]>([]); // simpan daftar posts

const fetchPosts = async () => {
  try {
    const response = await axios.get('http://localhost:3000/api/posts');
    posts.value = response.data;
    console.log("Data dari db.json:", posts.value);
  } catch (error) {
    console.error("Gagal ambil data:", error);
  }
};

// jalankan fetchPosts saat page pertama kali dibuka
onMounted(() => {
  fetchPosts();
});

onActivated(() => {
  fetchPosts() // jalan tiap kali halaman aktif lagi
})
const deletePost = async (postId: number) => {
  if (confirm('Apakah Anda yakin ingin menghapus post ini?')) {
    try{
      await axios.delete(`http://localhost:3000/api/posts/${postId}`);
      console.log('Menghapus post dengan ID:', postId);
      alert('Post berhasil dihapus');

      posts.value = posts.value.filter(p => p.id !== postId); // update daftar posts di UI
    } catch (error) {
      console.error('Gagal menghapus post:', error);
      alert('Gagal menghapus post');
    }
    
  }
};
</script>