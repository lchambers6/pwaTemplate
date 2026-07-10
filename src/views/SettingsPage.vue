<script setup lang="ts">
import { ref } from 'vue'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonIcon,
  alertController,
} from '@ionic/vue'
import { downloadOutline, cloudUploadOutline, trashOutline } from 'ionicons/icons'
import { settings, setTheme, type Theme } from '@/stores/settings'
import { exportData, importData, clearAllData } from '@/db/backup'

function onTheme(event: CustomEvent) {
  void setTheme(event.detail.value as Theme)
}

const fileInput = ref<HTMLInputElement | null>(null)

async function exportBackup() {
  const json = await exportData()
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function triggerImport() {
  fileInput.value?.click()
}

async function onFileChosen(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = '' // allow re-selecting the same file later
  if (!file) return
  try {
    await importData(await file.text())
    window.location.reload()
  } catch {
    const alert = await alertController.create({
      header: 'Import failed',
      message: "That file couldn't be read as a valid backup.",
      buttons: ['OK'],
    })
    await alert.present()
  }
}

async function confirmClear() {
  const alert = await alertController.create({
    header: 'Clear all data?',
    message: 'This permanently deletes all data stored on this device.',
    buttons: [
      { text: 'Cancel', role: 'cancel' },
      { text: 'Clear', role: 'destructive', handler: () => void doClear() },
    ],
  })
  await alert.present()
}
async function doClear() {
  await clearAllData()
  window.location.reload()
}
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Settings</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-list :inset="true">
        <ion-list-header>Appearance</ion-list-header>
        <ion-item>
          <ion-select
            label="Theme"
            interface="popover"
            :value="settings.theme"
            @ion-change="onTheme"
          >
            <ion-select-option value="system">System</ion-select-option>
            <ion-select-option value="light">Light</ion-select-option>
            <ion-select-option value="dark">Dark</ion-select-option>
          </ion-select>
        </ion-item>
      </ion-list>

      <ion-list :inset="true">
        <ion-list-header>Data</ion-list-header>
        <ion-item button :detail="false" @click="exportBackup">
          <ion-icon slot="start" :icon="downloadOutline" />
          <ion-label>Export backup</ion-label>
        </ion-item>
        <ion-item button :detail="false" @click="triggerImport">
          <ion-icon slot="start" :icon="cloudUploadOutline" />
          <ion-label>Import backup</ion-label>
        </ion-item>
        <ion-item button :detail="false" @click="confirmClear">
          <ion-icon slot="start" color="danger" :icon="trashOutline" />
          <ion-label color="danger">Clear all data</ion-label>
        </ion-item>
      </ion-list>

      <input
        ref="fileInput"
        type="file"
        accept="application/json"
        hidden
        @change="onFileChosen"
      />
    </ion-content>
  </ion-page>
</template>
