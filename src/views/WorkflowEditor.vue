<template>
  <div class="workflow-editor">
    <!-- Header -->
    <div class="editor-header">
      <div class="header-left">
        <el-button :icon="ArrowLeft" @click="goBack">返回</el-button>
        <el-divider direction="vertical" />
        <span class="editor-title">{{ isEdit ? '编辑工作流' : '创建工作流' }}</span>
      </div>
      <div class="header-center">
        <el-input
          v-model="workflowName"
          placeholder="请输入流程名称"
          style="width: 300px"
          :prefix-icon="Edit"
        />
      </div>
      <div class="header-right">
        <el-button @click="goBack">取消</el-button>
        <el-button type="primary" :icon="Check" @click="handleSave" :loading="saving">
          保存
        </el-button>
        <el-button type="success" :icon="Promotion" @click="handleDeploy">
          部署
        </el-button>
      </div>
    </div>

    <!-- BPMN Designer -->
    <div class="editor-content">
      <BpmnDesigner
        ref="designerRef"
        :xml="currentXml"
        @update:xml="onXmlChange"
        @commandStack-changed="onChanged"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Edit, Check, Promotion } from '@element-plus/icons-vue'
import BpmnDesigner from '../components/BpmnDesigner.vue'

const route = useRoute()
const router = useRouter()

const designerRef = ref(null)
const workflowName = ref('')
const currentXml = ref('')
const saving = ref(false)
const hasChanged = ref(false)

const isEdit = computed(() => !!route.params.id)

// Mock data for editing existing workflows
const mockWorkflows = {
  '1': {
    name: '请假审批',
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
  id="Definitions_1"
  targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_leave" name="请假审批" isExecutable="true">
    <bpmn:startEvent id="StartEvent_1" name="提交请假">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="Task_1" name="主管审批">
      <bpmn:incoming>Flow_1</bpmn:incoming>
      <bpmn:outgoing>Flow_2</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:userTask id="Task_2" name="HR确认">
      <bpmn:incoming>Flow_2</bpmn:incoming>
      <bpmn:outgoing>Flow_3</bpmn:outgoing>
    </bpmn:userTask>
    <bpmn:endEvent id="EndEvent_1" name="结束">
      <bpmn:incoming>Flow_3</bpmn:incoming>
    </bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="Task_2" />
    <bpmn:sequenceFlow id="Flow_3" sourceRef="Task_2" targetRef="EndEvent_1" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_leave">
      <bpmndi:BPMNShape id="_BPMNShape_StartEvent_1" bpmnElement="StartEvent_1">
        <dc:Bounds x="180" y="200" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="176" y="243" width="44" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_1_di" bpmnElement="Task_1">
        <dc:Bounds x="300" y="178" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="Task_2_di" bpmnElement="Task_2">
        <dc:Bounds x="480" y="178" width="100" height="80" />
      </bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1">
        <dc:Bounds x="662" y="200" width="36" height="36" />
        <bpmndi:BPMNLabel>
          <dc:Bounds x="669" y="243" width="22" height="14" />
        </bpmndi:BPMNLabel>
      </bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1">
        <di:waypoint x="216" y="218" />
        <di:waypoint x="300" y="218" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2">
        <di:waypoint x="400" y="218" />
        <di:waypoint x="480" y="218" />
      </bpmndi:BPMNEdge>
      <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3">
        <di:waypoint x="580" y="218" />
        <di:waypoint x="662" y="218" />
      </bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`
  },
  '2': {
    name: '报销审批',
    xml: ''
  },
  '3': {
    name: '采购审批',
    xml: ''
  }
}

onMounted(() => {
  if (isEdit.value) {
    loadWorkflow(route.params.id)
  }
})

function loadWorkflow(id) {
  // Simulate API call
  const workflow = mockWorkflows[id]
  if (workflow) {
    workflowName.value = workflow.name
    if (workflow.xml) {
      currentXml.value = workflow.xml
    }
  }
}

function onXmlChange(xml) {
  currentXml.value = xml
}

function onChanged() {
  hasChanged.value = true
}

async function handleSave() {
  if (!workflowName.value.trim()) {
    ElMessage.warning('请输入流程名称')
    return
  }

  saving.value = true
  try {
    const xml = await designerRef.value.getXml()
    // Simulate save API call
    console.log('Saving workflow:', { name: workflowName.value, xml })
    await new Promise(resolve => setTimeout(resolve, 800))
    ElMessage.success('保存成功')
    hasChanged.value = false
  } catch (err) {
    ElMessage.error('保存失败: ' + err.message)
  } finally {
    saving.value = false
  }
}

async function handleDeploy() {
  if (hasChanged.value) {
    ElMessage.warning('请先保存流程')
    return
  }
  await ElMessageBox.confirm('确定要部署该流程吗？', '确认部署', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  })
  ElMessage.success('部署成功')
}

function goBack() {
  if (hasChanged.value) {
    ElMessageBox.confirm('有未保存的更改，确定要离开吗？', '提示', {
      confirmButtonText: '离开',
      cancelButtonText: '继续编辑',
      type: 'warning'
    }).then(() => {
      router.push('/workflow')
    }).catch(() => {})
  } else {
    router.push('/workflow')
  }
}
</script>

<style scoped>
.workflow-editor {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 60px);
  margin: -20px;
  background: #fff;
}

.editor-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  border-bottom: 1px solid #e4e7ed;
  background: #fff;
  z-index: 10;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.editor-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.editor-content {
  flex: 1;
  overflow: hidden;
}
</style>
