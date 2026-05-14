<template>
  <div class="bpmn-designer">
    <!-- Toolbar -->
    <div class="bpmn-toolbar">
      <div class="toolbar-left">
        <el-button-group>
          <el-button :icon="ZoomIn" @click="zoomIn" title="放大" />
          <el-button :icon="ZoomOut" @click="zoomOut" title="缩小" />
          <el-button :icon="FullScreen" @click="fitViewport" title="适应画布" />
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button :icon="Back" @click="undo" title="撤销" />
          <el-button :icon="Right" @click="redo" title="重做" />
        </el-button-group>
      </div>
      <div class="toolbar-right">
        <el-button type="primary" :icon="Download" @click="downloadBpmn">导出 BPMN</el-button>
        <el-button :icon="Picture" @click="downloadSvg">导出 SVG</el-button>
      </div>
    </div>

    <!-- Canvas & Properties Panel -->
    <div class="bpmn-container">
      <div ref="canvasRef" class="bpmn-canvas"></div>
      <div ref="propertiesRef" class="bpmn-properties"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { ZoomIn, ZoomOut, FullScreen, Back, Right, Download, Picture } from '@element-plus/icons-vue'
import BpmnModeler from 'bpmn-js/lib/Modeler'
import {
  BpmnPropertiesPanelModule,
  BpmnPropertiesProviderModule,
  CamundaPlatformPropertiesProviderModule
} from 'bpmn-js-properties-panel'
import CamundaBpmnModdle from 'camunda-bpmn-moddle/resources/camunda.json'

// Import bpmn-js styles
import 'bpmn-js/dist/assets/diagram-js.css'
import 'bpmn-js/dist/assets/bpmn-js.css'
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css'
import '@bpmn-io/properties-panel/assets/properties-panel.css'

const props = defineProps({
  xml: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:xml', 'commandStack-changed'])

const canvasRef = ref(null)
const propertiesRef = ref(null)
let bpmnModeler = null
let currentZoom = 1

// Default empty BPMN XML
const defaultXml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  id="Definitions_1"
  targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" name="新流程" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="开始" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="_BPMNShape_StartEvent_1" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="160" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="187" y="203" width="22" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`

onMounted(() => {
  initModeler()
})

onBeforeUnmount(() => {
  if (bpmnModeler) {
    bpmnModeler.destroy()
    bpmnModeler = null
  }
})

watch(() => props.xml, (newXml) => {
  if (newXml && bpmnModeler) {
    importXml(newXml)
  }
})

async function initModeler() {
  bpmnModeler = new BpmnModeler({
    container: canvasRef.value,
    propertiesPanel: {
      parent: propertiesRef.value
    },
    additionalModules: [
      BpmnPropertiesPanelModule,
      BpmnPropertiesProviderModule,
      CamundaPlatformPropertiesProviderModule
    ],
    moddleExtensions: {
      camunda: CamundaBpmnModdle
    }
  })

  // Listen for changes
  bpmnModeler.on('commandStack.changed', async () => {
    const { xml } = await bpmnModeler.saveXML({ format: true })
    emit('update:xml', xml)
    emit('commandStack-changed', xml)
  })

  // Import initial XML
  const xmlToImport = props.xml || defaultXml
  await importXml(xmlToImport)
}

async function importXml(xml) {
  try {
    await bpmnModeler.importXML(xml)
    fitViewport()
  } catch (err) {
    console.error('Error importing BPMN XML:', err)
  }
}

function zoomIn() {
  currentZoom = Math.min(currentZoom + 0.1, 3)
  bpmnModeler.get('canvas').zoom(currentZoom)
}

function zoomOut() {
  currentZoom = Math.max(currentZoom - 0.1, 0.3)
  bpmnModeler.get('canvas').zoom(currentZoom)
}

function fitViewport() {
  bpmnModeler.get('canvas').zoom('fit-viewport', 'auto')
  currentZoom = 1
}

function undo() {
  bpmnModeler.get('commandStack').undo()
}

function redo() {
  bpmnModeler.get('commandStack').redo()
}

async function downloadBpmn() {
  try {
    const { xml } = await bpmnModeler.saveXML({ format: true })
    downloadFile('process.bpmn', xml, 'application/xml')
  } catch (err) {
    console.error('Error exporting BPMN:', err)
  }
}

async function downloadSvg() {
  try {
    const { svg } = await bpmnModeler.saveSVG()
    downloadFile('process.svg', svg, 'image/svg+xml')
  } catch (err) {
    console.error('Error exporting SVG:', err)
  }
}

function downloadFile(filename, data, mimeType) {
  const blob = new Blob([data], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

// Expose methods for parent component
defineExpose({
  getXml: async () => {
    const { xml } = await bpmnModeler.saveXML({ format: true })
    return xml
  },
  importXml,
  getModeler: () => bpmnModeler
})
</script>

<style scoped>
.bpmn-designer {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
}

.bpmn-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  border-bottom: 1px solid #e4e7ed;
  background: #fafafa;
}

.toolbar-left,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bpmn-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.bpmn-canvas {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

.bpmn-properties {
  width: 320px;
  border-left: 1px solid #e4e7ed;
  overflow-y: auto;
  background: #fafafa;
}

/* Override properties panel styles */
.bpmn-properties :deep(.bio-properties-panel) {
  font-size: 13px;
}
</style>
