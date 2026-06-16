# 學習需求文件：作業系統

> 產生時間：2026-06-16｜來源素材：作業系統.md

---

## 1. 學習者背景

| 項目 | 內容 |
|---|---|
| 學科領域 | 資訊工程 |
| 先備課程 | 基本程式設計、資料結構、計算機概論 |
| 學習動機 | 系統性理解作業系統核心概念，應付課堂考試、作業與基本面試題 |
| 每週可用時間 | 約 6 小時 |
| 總學習週期 | 8 週（共約 48 小時） |

---

## 2. 學習目標

完成讀書計畫後，學習者應能達到以下能力：

1. **理解作業系統的角色與功能**：能說明 OS 在電腦系統中負責的任務，包含 Kernel/User Mode 切換與 System Call 機制。
2. **掌握行程、執行緒與排程概念**：能描述 Process、Thread、PCB 的結構，並計算 CPU Scheduling 演算法的等待時間與 turnaround time。
3. **理解同步問題與死結處理**：能辨識 Race Condition，正確使用 Semaphore，並判斷 Deadlock 成立條件與選擇合適處理策略。
4. **掌握記憶體管理與虛擬記憶體**：能解釋 Paging、TLB、Page Table 的運作流程，並計算 Page Replacement 結果。
5. **理解檔案系統與 I/O 管理**：能說明 File Allocation、Inode 結構與 Disk Scheduling 的基本運作。
6. **能解釋常見 OS 概念與考題**：能以清晰語言描述核心概念，並辨識常見陷阱。
7. **透過測驗與錯題整理進行複習**：能利用小測驗自我檢核，並整理弱點主題。

---

## 3. 先備知識分析

### 已具備的知識

- 基本程式設計概念（變數、函數、迴圈、條件判斷）
- 資料結構基礎（陣列、鏈結串列、堆疊、佇列）
- 計算機概論（CPU、記憶體、I/O 裝置的基本概念）

### 需要補充或確認的知識

- **二進位與十六進位換算**：記憶體位址計算需要用到。
- **C 語言基本語法**（假設）：理解 OS 範例程式碼時需要。
- **基本數學邏輯**：Scheduling 計算題需要加減乘除與公式推導能力。

> **假設**：學習者具備上述先備知識，若有不足請先補強計算機概論相關部分。

---

## 4. 學習主題拆解

以下將 8 週學習主題依序拆解為可執行的學習單元：

### 第 1 週：作業系統概論與 System Call
- 作業系統的定義與功能
- Kernel Mode vs User Mode
- System Call 機制與種類
- Interrupt（中斷）與 Exception（例外）
- Process vs Program vs Thread 初步認識

### 第 2 週：行程（Process）與執行緒（Thread）
- Process 生命週期與狀態轉換
- Process Control Block（PCB）結構
- Context Switch 運作原理
- Thread 的概念與與 Process 的差異
- 多執行緒的優缺點

### 第 3 週：CPU 排程演算法
- CPU Scheduling 基本概念（Burst Time、Waiting Time、Turnaround Time）
- FCFS（First-Come, First-Served）
- SJF（Shortest Job First）
- Round Robin
- Priority Scheduling
- 排程演算法比較與計算練習

### 第 4 週：同步問題與互斥機制
- Race Condition 的定義與產生原因
- Critical Section 問題
- Mutex Lock
- Semaphore（P/V 操作）
- Monitor
- Producer-Consumer Problem 實例解析

### 第 5 週：死結（Deadlock）
- Deadlock 的四個必要條件（互斥、持有等待、不可搶占、循環等待）
- Resource Allocation Graph（RAG）
- Deadlock Prevention（預防）
- Deadlock Avoidance（避免）：Banker's Algorithm
- Deadlock Detection（偵測）
- Deadlock Recovery（恢復）

### 第 6 週：記憶體管理
- Address Binding 三個時期
- Logical Address vs Physical Address
- Paging 機制
- Segmentation 機制
- Page Table 結構
- TLB（Translation Lookaside Buffer）

### 第 7 週：虛擬記憶體與 Page Replacement
- Virtual Memory 概念
- Demand Paging
- Page Fault 處理流程
- Page Replacement 演算法：FIFO、LRU、Optimal
- Thrashing 現象

### 第 8 週：檔案系統、I/O 管理與總複習
- File 與 Directory 結構
- File Allocation（Contiguous、Linked、Indexed）
- Inode 結構
- Free Space Management
- I/O Device、Device Driver、DMA
- Disk Scheduling（FCFS、SSTF、SCAN、C-SCAN）
- RAID 基本概念
- 全科重點回顧與弱點補強

---

## 5. 主題難度分析

| 主題 | 難度 | 說明 |
|---|---|---|
| 作業系統概論 | ★★☆☆☆ | 概念較抽象但不涉及計算，適合快速建立全局觀 |
| Process 與 Thread | ★★★☆☆ | 概念多且容易混淆，需要圖解輔助 |
| CPU Scheduling | ★★★★☆ | 計算題多，需要多次練習才能熟練 |
| 同步與互斥 | ★★★★☆ | P/V 操作邏輯易錯，Producer-Consumer 需要實例反覆練習 |
| Deadlock | ★★★☆☆ | 四個條件需要理解而非背誦，Banker's Algorithm 需要計算練習 |
| 記憶體管理 | ★★★★☆ | Paging 與 TLB 的位址轉換容易混淆，需要多畫圖 |
| Virtual Memory | ★★★★★ | 抽象程度最高，Page Replacement 計算需要多練習 |
| 檔案系統與 I/O | ★★★☆☆ | 概念相對獨立，適合在後期學習 |

---

## 6. 學習時間限制

| 項目 | 規劃 |
|---|---|
| 總週數 | 8 週 |
| 每週學習時數 | 6 小時 |
| 總學習時數 | 約 48 小時 |
| 每週建議配置 | 概念學習 3 h + 練習 1.5 h + 複習與自我檢核 1.5 h |

> **注意**：第 3 週（CPU Scheduling）與第 7 週（Virtual Memory）難度較高，若時間允許可在該週多投入 1～2 小時。

---

## 7. 評量與自我檢核方式

每週結束後，學習者應能通過以下檢核：

1. **概念問答**：用自己的話解釋本週核心名詞（不看筆記）。
2. **名詞比較題**：分辨相似概念（如 Process vs Thread、Paging vs Segmentation）。
3. **計算練習**：完成至少 1 題排程或記憶體計算題。
4. **情境應用**：回答「如果 X 情況發生，OS 會如何處理？」型問題。
5. **錯題整理**：將本週做錯的題目記錄並說明錯誤原因。

考前加強方向：

- Process、Thread、Program 三者比較表
- Scheduling 演算法計算（等待時間、turnaround time）
- Semaphore P/V 操作判斷
- Deadlock 四個條件與 Banker's Algorithm
- Paging、TLB 位址計算
- Page Replacement 演算法結果比較
- File Allocation 三種方式比較

---

## 8. 可能遇到的學習困難

| # | 困難描述 | 建議因應方式 |
|---|---|---|
| 1 | 混淆 Program、Process 與 Thread | 畫狀態圖比較三者關係；用生活化比喻輔助理解 |
| 2 | 不熟悉 Context Switch 的實際意義 | 搭配流程圖說明 PCB 保存與恢復的步驟 |
| 3 | Scheduling 計算題算錯等待時間 | 製作表格逐步計算，先練習 FCFS 再挑戰 SJF |
| 4 | Semaphore P/V 操作順序判斷錯誤 | 用 Producer-Consumer 實例一步步推導 |
| 5 | Deadlock 四個條件能背但不會應用 | 設計情境題，讓學習者判斷哪個條件被破壞 |
| 6 | Paging、TLB、Virtual Memory 關係混淆 | 畫位址轉換流程圖，標出每個元件的角色 |
| 7 | Page Replacement 演算法需多練習 | 每週完成至少 2 題計算練習，並比較三種演算法差異 |

---

## 9. 學習策略與輔助工具建議

### 學習策略

1. **先建立全局觀**：第 1 週不要鑽研細節，先理解 OS 整體架構。
2. **圖解輔助**：Paging、Virtual Memory、Context Switch 等主題適合畫圖整理。
3. **比較表格**：對容易混淆的概念製作對照表（如 Scheduling 演算法比較）。
4. **計算反覆練習**：Scheduling 與 Page Replacement 題目需要多次練習才能熟練。
5. **情境化學習**：將抽象概念轉換成生活化情境（如 Semaphore 類比紅綠燈）。

### AI 工具輔助建議

| 應用情境 | AI 工具可以做什麼 |
|---|---|
| 概念整理 | 請 AI 用簡短語言解釋抽象概念（如 TLB、Virtual Memory） |
| 名詞比較 | 請 AI 產生比較表（如 FIFO vs LRU vs Optimal） |
| 計算練習 | 請 AI 出題並說明計算步驟 |
| 情境題 | 請 AI 設計應用情境題，測試概念理解深度 |
| 錯題分析 | 將錯誤答案貼給 AI，請它找出錯誤原因 |
| 考前複習 | 請 AI 產生本週重點摘要與考前清單 |
| 進度管理 | 使用 Dashboard 追蹤每週任務完成率 |

### 筆記工具建議

- **Notion 或 Obsidian**：建立每週概念筆記與比較表格
- **Anki**：製作重要名詞的閃卡，利用碎片時間複習
- **紙本畫圖**：Paging 流程圖、Deadlock RAG 圖建議手繪練習

---

## 10. 助教或教師可以提供的引導建議

1. **第 2～3 週**（Process、Scheduling）：在課堂上出計算題，請學習者上台演示計算過程，可以快速發現常見錯誤。
2. **第 4～5 週**（同步與 Deadlock）：設計情境討論題（如「這個程式碼是否有 Race Condition？」），引導學習者主動推理。
3. **第 6～7 週**（記憶體管理）：提供位址轉換的步驟範本，讓學習者先照步驟練習，再嘗試獨立解題。
4. **第 8 週**（總複習）：進行模擬考或題目大挑戰，讓學習者整合所有週的知識。
5. **全程**：鼓勵學習者每週結束後提交「本週我學到什麼 / 我還不懂什麼」的簡短反思，作為調整教學的依據。

---

> 本文件由 learner-requirement skill 根據 `作業系統.md` 自動產生，可作為週計畫產生的輸入素材。
