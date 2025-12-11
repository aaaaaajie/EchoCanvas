一句话：按住说话 → 自动生成文本/图片块到画布，块可拖拽并保存为 JSON。

目标用户：需要快速将语音想法转成可视化内容的创作者或产品经理。

MVP 功能列表（必须实现）：
	1.	语音记录（按住录音，松开上传） → 后端 ASR 返回文本
	2.	文本块生成：ASR 返回文本后生成 TextBlock 并自动按顺序插入画布
	3.	图像生成（关键词触发）：“画/生成/图片/来一张”等关键词触发 image API，生成 ImageBlock
	4.	简单自动布局：新块顺序从上到下排列，固定间距 20px
	5.	拖拽移动：块可拖拽并更新位置（react-draggable）
	6.	保存/加载：将 canvas JSON 保存在后端（简单文件或 DB）

非必要功能（可去除）：实时语音流、情绪识别、复杂布局、用户系统、历史版本

性能目标（MVP）：
	•	ASR 延迟：尽量 <3s（取决于模型）
	•	图片生成：<6s（取决于模型）
	•	支持 100 个 block 不明显卡顿

交互流程（用户路径）：
	1.	打开页面，看到白画布与底部大圆形“按住说话”按钮
	2.	按住并说话，松开后轮询/调用 /api/asr 返回文本
	3.	若文本包含关键词（画/生成/图片/来一张），调用 /api/generate_image 生成图片
	4.	前端将返回内容转成 Block（text/image），插入画布并自动排版
	5.	用户可拖拽调整位置，点击保存（/api/canvas/save）

⸻

二、API 设计（简洁、可复制）

后端使用 Express + bodyParser + 简单文件数据库（JSON files）或 SQLite/Mongo 可选

	1.	POST /api/asr

	•	描述：接收音频文件（multipart/form-data），返回识别文本。
	•	请求：form-data: { file: audioBlob }
	•	返回（200）：

	2.	POST /api/generate_image

	•	描述：接收 prompt，返回图片 URL 或 base64。
	•	请求 JSON: { "prompt": "北京天坛手绘风格草图" }
	•	返回：{ "imageUrl": "/static/images/xxx.png" // 或 base64 字符串 }
	3.	POST /api/canvas/save
	•	描述：保存 canvas JSON
	•	请求：
	{
  		"canvasId": "abc123",
  		"canvas": { "blocks": [...], "meta": {} }
	}
	返回：{ "ok": true, "canvasId": "abc123" }
	4.	GET /api/canvas/load?canvasId=abc123
	返回对应 JSON

五、两天交付拆解（可直接分配给 1 人或两人协作）

总体原则：第一天做“可用底座 + 文本生成”；第二天做“图片 + 打磨”。

Day 1 — 骨架与语音→文本流程（必做）

上午（3.5h）
	•	初始化前端项目（Vite / CRA），添加依赖 react-draggable、axios
	•	搭建 Canvas 页面、Block 渲染（TextBlock、ImageBlock 占位）
	•	加入基本样式、全局布局

下午（4h）
	•	实现 useAudioRecorder、VoiceButton（按住录音）, 测试本地录音
	•	实现后端 Express 项目并跑起来（/api/asr 返回 mock）
	•	前端调用 /api/asr，创建 TextBlock 并插入画布
	•	实现拖拽并保存本地 state（浏览器刷新先不做持久化）

交付目标（EOD）：按住说话→文本块自动出现；块可拖拽。

Day 2 — 图片生成、保存与 UI 打磨（必做）

上午（3.5h）
	•	实现 /api/generate_image（mock 占位或接云图像 API）
	•	前端识别关键词触发 image 请求并渲染 ImageBlock
	•	自动布局：新块顺序插入，间距 20px

下午（4h）
	•	添加 /api/canvas/save 与 load（文件存储或简单 DB）
	•	UI 美化（圆角、阴影、按钮动画）；显示 Loading 状态
	•	做一个 1 分钟演示视频（或 GIF）用于展示给老板

交付目标（EOD）：语音→文本/图片→画布，能保存/加载；外观可演示。