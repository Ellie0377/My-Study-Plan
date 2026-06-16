# 作業系統讀書計畫｜8 週週計畫

> 根據 `outputs/learner_requirements.md` 產生｜每週 6 小時｜共 8 週

---

## 1. 讀書計畫總覽

| 項目 | 內容 |
|---|---|
| 科目 | 作業系統（Operating Systems） |
| 總週數 | 8 週 |
| 每週學習時數 | 6 小時 |
| 目標 | 系統性掌握 OS 核心概念，能應付考試、作業與基本面試題 |
| 評量方式 | 每週自我檢核 + 小測驗 + 錯題整理 |

---

## 2. 學習週期安排表

| 週次 | 主題 | 難度 | 重點類型 |
|---|---|---|---|
| Week 1 | 作業系統概論與 System Call | ★★☆☆☆ | 概念建立 |
| Week 2 | Process、Thread 與 Context Switch | ★★★☆☆ | 概念理解 + 圖解 |
| Week 3 | CPU Scheduling 演算法 | ★★★★☆ | 計算練習重點週 |
| Week 4 | 同步問題、Semaphore 與 Monitor | ★★★★☆ | 邏輯推理 + 應用 |
| Week 5 | Deadlock 與處理策略 | ★★★☆☆ | 條件分析 + 計算 |
| Week 6 | 記憶體管理、Paging 與 TLB | ★★★★☆ | 位址計算 + 圖解 |
| Week 7 | Virtual Memory 與 Page Replacement | ★★★★★ | 計算 + 演算法比較 |
| Week 8 | 檔案系統、I/O 管理與總複習 | ★★★☆☆ | 概念整合 + 弱點補強 |

---

## 3. 每週學習目標

| 週次 | 學習目標 |
|---|---|
| Week 1 | 能說明 OS 的功能，區分 Kernel/User Mode，解釋 System Call 流程 |
| Week 2 | 能描述 Process 狀態轉換，解釋 PCB 結構與 Context Switch 意義 |
| Week 3 | 能計算 FCFS、SJF、RR、Priority 的等待時間與 turnaround time |
| Week 4 | 能識別 Race Condition，正確寫出 Semaphore P/V 操作，解析 Producer-Consumer |
| Week 5 | 能說明 Deadlock 四個必要條件，執行 Banker's Algorithm 的基本計算 |
| Week 6 | 能解釋 Logical/Physical Address 差異，畫出 Paging + TLB 的位址轉換流程 |
| Week 7 | 能模擬 FIFO、LRU、Optimal 的 Page Replacement 過程，說明 Thrashing |
| Week 8 | 能整合全科知識，完成模擬考題，整理並補強弱點主題 |

---

## 4. 每週主題安排

### Week 1｜作業系統概論與 System Call

**本週應理解：**
- OS 在電腦系統中扮演什麼角色？
- Kernel Mode 與 User Mode 有什麼差異，為什麼要區分？
- System Call 是什麼？什麼時候會用到？
- 中斷（Interrupt）和例外（Exception）有什麼不同？

**本週應能做到：**
- 用自己的話解釋 OS 的五大功能
- 說明 System Call 的執行流程（User → Kernel → 返回 User）

**常見誤解：**
- 把 Process 和 Program 當成同一件事（Process 是執行中的 Program）
- 認為 System Call 就是函式呼叫（System Call 涉及模式切換）

---

### Week 2｜Process、Thread 與 Context Switch

**本週應理解：**
- Process 的五種狀態與轉換條件
- PCB 保存了哪些資訊？為什麼需要 PCB？
- Context Switch 的觸發時機與執行流程
- Thread 與 Process 的關係，多執行緒的優勢與風險

**本週應能做到：**
- 畫出 Process 狀態轉換圖
- 比較 Process vs Thread vs Program 的差異

**常見誤解：**
- 認為 Context Switch 是免費的（Context Switch 有時間成本）
- 混淆 Thread 與 Process 的記憶體共享方式

---

### Week 3｜CPU Scheduling 演算法

**本週應理解：**
- Scheduling 的目標（最大化 CPU 利用率、最小化等待時間）
- FCFS、SJF（Non-preemptive/Preemptive）、Round Robin、Priority 的運作方式
- 等待時間（Waiting Time）與 Turnaround Time 的計算方式

**本週應能做到：**
- 給定 Process 清單，計算各演算法的 Gantt Chart 與平均等待時間
- 比較各演算法的優缺點（Starvation、Response Time 等）

**常見誤解：**
- 在 RR 演算法中搞錯 Time Quantum 切換時機
- 混淆 Preemptive 與 Non-preemptive SJF 的計算方式

---

### Week 4｜同步問題、Semaphore 與 Monitor

**本週應理解：**
- Race Condition 是什麼？怎麼產生的？
- Critical Section 問題的三個條件（Mutual Exclusion、Progress、Bounded Waiting）
- Mutex、Semaphore、Monitor 各自的機制與適用情境
- Producer-Consumer Problem 的同步解法

**本週應能做到：**
- 判斷一段程式碼是否有 Race Condition
- 用 Semaphore 寫出 Producer-Consumer 的同步解法框架

**常見誤解：**
- Semaphore 的 P（wait）與 V（signal）操作順序搞反
- 認為 Mutex 和 Binary Semaphore 完全相同

---

### Week 5｜Deadlock 與處理策略

**本週應理解：**
- Deadlock 的四個必要條件（Mutual Exclusion、Hold and Wait、No Preemption、Circular Wait）
- Resource Allocation Graph（RAG）的畫法與判斷
- Deadlock Prevention、Avoidance、Detection、Recovery 各自的方法與代價

**本週應能做到：**
- 判斷給定情境是否會發生 Deadlock
- 說明 Banker's Algorithm 的基本邏輯（Safe State 的概念）

**常見誤解：**
- 認為只要有循環就一定有 Deadlock（需要考慮 Multi-instance）
- 混淆 Prevention 與 Avoidance 的差異

---

### Week 6｜記憶體管理、Paging 與 TLB

**本週應理解：**
- Logical Address 與 Physical Address 的差異與轉換關係
- Paging 機制：Page、Frame、Page Table 的結構
- TLB 的功能：加速位址轉換，減少 Memory Access 次數
- Segmentation 的概念與與 Paging 的差異

**本週應能做到：**
- 給定 Logical Address，計算對應的 Physical Address（含 TLB）
- 比較 Paging 與 Segmentation 的優缺點

**常見誤解：**
- 混淆 Page Number 與 Offset 的位元數計算
- 不清楚 TLB Hit vs Miss 對記憶體存取次數的影響

---

### Week 7｜Virtual Memory 與 Page Replacement

**本週應理解：**
- Virtual Memory 的概念：允許執行比實體記憶體更大的程式
- Demand Paging：只在需要時載入頁面
- Page Fault 的處理流程
- FIFO、LRU、Optimal 三種 Page Replacement 演算法
- Thrashing 的定義與成因

**本週應能做到：**
- 給定 Reference String 與 Frame 數，計算各演算法的 Page Fault 次數
- 比較三種演算法在不同情境下的表現

**常見誤解：**
- 認為增加 Frame 數一定減少 Page Fault（FIFO 的 Belady's Anomaly）
- LRU 演算法的「最近最少使用」容易和「最少使用次數」混淆

---

### Week 8｜檔案系統、I/O 管理與總複習

**本週應理解：**
- File 的三種 Allocation 方式：Contiguous、Linked、Indexed
- Inode 結構與 Direct/Indirect Block
- Free Space Management（Bit Map vs Linked List）
- I/O 裝置類型、Device Driver、DMA 的功能
- Disk Scheduling：SSTF、SCAN、C-SCAN 的計算

**本週應能做到：**
- 比較三種 File Allocation 的優缺點
- 回答全科模擬考題，找出並整理弱點主題

**常見誤解：**
- 混淆 Indexed Allocation 與 Inode 的層級結構
- 不清楚 DMA 與 Interrupt-driven I/O 的適用情境

---

## 5. 每日學習任務

### Week 1 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 閱讀 OS 概論：OS 的定義、功能、種類；畫出系統架構圖 | 1.5 h |
| Day 2 | 學習 Kernel/User Mode 切換與 System Call 機制；整理 System Call 類型 | 1.5 h |
| Day 3 | 學習 Interrupt 與 Exception 的差異；初步認識 Process vs Program vs Thread | 1 h |
| Day 4 | 自我檢核：用自己的話回答本週 5 個核心問題；整理錯誤概念 | 1 h |
| Day 5 | 練習 1～2 題概念辨識題；整理本週重點筆記 | 1 h |

### Week 2 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Process 狀態（New, Ready, Running, Waiting, Terminated）；畫狀態轉換圖 | 1.5 h |
| Day 2 | 學習 PCB 結構；理解 Context Switch 的觸發流程與成本 | 1.5 h |
| Day 3 | 學習 Thread 的概念；比較 Thread vs Process 的記憶體共享方式 | 1 h |
| Day 4 | 比較 Program、Process、Thread 三者差異（製作對照表） | 1 h |
| Day 5 | 自我檢核 + 小測驗 + 錯題整理 | 1 h |

### Week 3 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Scheduling 基本概念（Burst Time、Waiting Time、Turnaround Time）；練習 FCFS | 1.5 h |
| Day 2 | 學習 SJF（Non-preemptive 與 Preemptive），畫 Gantt Chart | 1.5 h |
| Day 3 | 學習 Round Robin（不同 Time Quantum 的效果）；學習 Priority Scheduling | 1 h |
| Day 4 | 綜合計算練習：給定 Process 清單，計算各演算法平均等待時間 | 1.5 h |
| Day 5 | 比較各演算法優缺點；整理常考陷阱；錯題回顧 | 0.5 h |

### Week 4 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Race Condition 與 Critical Section 的定義；理解 Mutual Exclusion 的需求 | 1.5 h |
| Day 2 | 學習 Mutex Lock 與 Semaphore（P/V 操作）；練習判斷 P/V 順序 | 1.5 h |
| Day 3 | 學習 Monitor；理解 Producer-Consumer Problem 的同步解法 | 1 h |
| Day 4 | 練習 Semaphore 應用題（至少 2 題） | 1.5 h |
| Day 5 | 自我檢核 + 小測驗 + 錯題整理 | 0.5 h |

### Week 5 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Deadlock 四個必要條件；練習判斷情境是否滿足條件 | 1.5 h |
| Day 2 | 學習 RAG；判斷 Deadlock 是否存在（Single/Multi-instance） | 1.5 h |
| Day 3 | 學習 Deadlock Prevention 與 Avoidance（Banker's Algorithm 基本概念） | 1 h |
| Day 4 | 學習 Deadlock Detection 與 Recovery；比較四種策略的優缺點 | 1 h |
| Day 5 | 自我檢核 + 小測驗 + 錯題整理 | 1 h |

### Week 6 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Logical vs Physical Address；理解 Address Binding 的三個時期 | 1.5 h |
| Day 2 | 學習 Paging：Page、Frame、Page Table 的結構；畫位址轉換圖 | 1.5 h |
| Day 3 | 學習 TLB：TLB Hit vs Miss 對記憶體存取次數的影響；計算 EAT | 1 h |
| Day 4 | 學習 Segmentation；比較 Paging vs Segmentation | 1 h |
| Day 5 | 計算練習（Paging + TLB）；自我檢核 + 錯題整理 | 1 h |

### Week 7 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 Virtual Memory 概念；理解 Demand Paging 的運作流程 | 1.5 h |
| Day 2 | 學習 Page Fault 處理流程；學習 FIFO Page Replacement 並練習計算 | 1.5 h |
| Day 3 | 學習 LRU 與 Optimal Page Replacement；練習計算 | 1.5 h |
| Day 4 | 比較三種演算法差異；理解 Belady's Anomaly；學習 Thrashing | 1 h |
| Day 5 | 綜合計算練習（Reference String）；自我檢核 + 錯題整理 | 0.5 h |

### Week 8 每日任務（共 6 小時）

| 天 | 任務 | 預估時間 |
|---|---|---|
| Day 1 | 學習 File System：File Allocation 三種方式；Inode 結構 | 1.5 h |
| Day 2 | 學習 Free Space Management；I/O 裝置、Device Driver、DMA | 1 h |
| Day 3 | 學習 Disk Scheduling（SSTF、SCAN、C-SCAN）並練習計算 | 1 h |
| Day 4 | 全科模擬考（覆蓋 Week 1～7 的重點題型） | 1.5 h |
| Day 5 | 弱點主題補強 + 整理最終複習清單 | 1 h |

---

## 6. 每個任務的預估時間

| 任務類型 | 預估時間 |
|---|---|
| 閱讀概念 + 做筆記 | 1 ~ 1.5 h / 單元 |
| 畫圖整理（狀態圖、流程圖、位址轉換） | 0.5 h |
| 計算練習（Scheduling、Paging、Page Replacement） | 1 ~ 1.5 h |
| 自我檢核問答（5 題以內） | 0.5 h |
| 小測驗（每週 3～5 題） | 0.5 h |
| 錯題整理 | 0.5 h |
| 週末回顧與計畫調整 | 0.5 h |

---

## 7. 複習節點

| 複習時機 | 方式 |
|---|---|
| 每週 Day 4～5 | 回顧本週核心概念、完成自我檢核 |
| Week 4 結束後 | 整合複習 Week 1～3（OS 概論、Process、Scheduling） |
| Week 7 結束後 | 整合複習 Week 4～6（同步、Deadlock、記憶體） |
| Week 8 | 全科模擬考 + 弱點補強 |
| 考前一週 | 使用考前複習清單快速過一遍所有主題 |

---

## 8. 練習與應用任務

- **排程計算練習**（Week 3）：給定 5 個 Process，分別用 FCFS、SJF、RR(q=2)、Priority 計算平均等待時間，比較結果。
- **Semaphore 應用題**（Week 4）：設計 Bounded Buffer 的 Semaphore 同步解法。
- **Banker's Algorithm 練習**（Week 5）：給定資源分配表，判斷是否處於 Safe State。
- **Paging 位址轉換計算**（Week 6）：給定 Page Size 與 Page Table，計算 Logical → Physical Address。
- **Page Replacement 模擬**（Week 7）：給定 Reference String（10～15 個頁號），計算 FIFO、LRU、Optimal 的 Page Fault 次數。
- **Disk Scheduling 計算**（Week 8）：給定磁頭位置與請求佇列，計算 SSTF、SCAN、C-SCAN 的磁頭移動總距離。

---

## 9. 自我檢核問題

### Week 1
1. 作業系統的五大功能是什麼？
2. Kernel Mode 與 User Mode 的差異是什麼？為什麼要區分？
3. System Call 和一般函式呼叫有什麼不同？
4. Interrupt 和 Exception 的差異是什麼？
5. Process 和 Program 有什麼不同？

### Week 2
1. Process 的五種狀態分別是什麼？什麼情況會觸發狀態轉換？
2. PCB 保存哪些資訊？為什麼每個 Process 需要自己的 PCB？
3. Context Switch 的執行流程是什麼？為什麼 Context Switch 有成本？
4. Thread 和 Process 在記憶體使用上有什麼差異？
5. 為什麼多執行緒能提升效能，但也帶來風險？

### Week 3
1. 什麼是 Burst Time、Waiting Time 和 Turnaround Time？
2. FCFS 的主要缺點是什麼（Convoy Effect）？
3. Preemptive SJF 和 Non-preemptive SJF 的差異是什麼？
4. Round Robin 的 Time Quantum 大小如何影響效能？
5. Priority Scheduling 的 Starvation 問題如何解決（Aging）？

### Week 4
1. Race Condition 是怎麼產生的？用一個例子說明。
2. Critical Section 問題需要滿足哪三個條件？
3. Semaphore 的 P 操作和 V 操作各做什麼事？
4. Mutex 和 Semaphore 有什麼差異？
5. Producer-Consumer Problem 的同步解法中，Semaphore 的初始值各是多少？

### Week 5
1. Deadlock 的四個必要條件是什麼？如果破壞一個會怎樣？
2. 如何用 RAG 判斷是否發生 Deadlock？
3. Deadlock Prevention 和 Deadlock Avoidance 的差異是什麼？
4. Banker's Algorithm 中，什麼是 Safe State？
5. Deadlock Detection 和 Recovery 各自的代價是什麼？

### Week 6
1. Logical Address 和 Physical Address 的差異是什麼？
2. Paging 如何將 Logical Address 轉換為 Physical Address？
3. TLB 的作用是什麼？TLB Hit 和 TLB Miss 對記憶體存取次數的影響？
4. Paging 和 Segmentation 各有什麼優缺點？
5. 什麼是 Internal Fragmentation？什麼是 External Fragmentation？

### Week 7
1. Virtual Memory 的概念是什麼？它如何讓程式比實體記憶體更大？
2. Page Fault 發生時，OS 執行哪些步驟？
3. FIFO Page Replacement 的 Belady's Anomaly 是什麼？
4. LRU 和 Optimal 演算法有什麼差異？為什麼 Optimal 不可實作？
5. 什麼是 Thrashing？如何避免？

### Week 8
1. File 的三種 Allocation 方式各有什麼優缺點？
2. Inode 的結構是什麼？Direct、Indirect、Double Indirect Block 如何運作？
3. DMA 和 Interrupt-driven I/O 的差異是什麼？
4. SSTF Disk Scheduling 的主要缺點是什麼？
5. SCAN 和 C-SCAN 的差異是什麼？

---

## 10. AI 輔助學習建議

| 週次 | AI 工具建議用法 |
|---|---|
| Week 1 | 請 AI 用生活化比喻解釋 Kernel/User Mode 切換（如餐廳服務比喻） |
| Week 2 | 請 AI 畫出 Process 狀態轉換圖（Mermaid 語法）並解釋每個轉換條件 |
| Week 3 | 請 AI 出一組 Scheduling 計算題並逐步說明計算方式 |
| Week 4 | 請 AI 檢查自己寫的 Semaphore P/V 解法是否正確 |
| Week 5 | 請 AI 設計一個情境題：「以下資源分配表是否會發生 Deadlock？」 |
| Week 6 | 請 AI 出一道 Paging 位址計算題並說明每個步驟 |
| Week 7 | 請 AI 模擬 Reference String 的 FIFO、LRU、Optimal 計算過程 |
| Week 8 | 請 AI 產生全科考前複習清單（依主題分類，標出高頻考點） |

---

## 11. 助教或教師教學提醒

| 週次 | 教學提醒 |
|---|---|
| Week 1 | 先確認學習者已有基本計算機概論背景；用架構圖幫助建立全局觀 |
| Week 2 | 強調 Context Switch 的成本概念；請學習者手繪 Process 狀態圖 |
| Week 3 | 在課堂上示範 Gantt Chart 畫法；讓學習者用不同演算法計算相同題組，比較差異 |
| Week 4 | 設計有 Race Condition 的程式碼片段，讓學習者找出問題所在 |
| Week 5 | 用 RAG 圖輔助說明 Deadlock 成立條件；強調 Prevention vs Avoidance 的不同出發點 |
| Week 6 | 提供位址計算的標準步驟範本；讓學習者先照步驟練習再嘗試獨立解題 |
| Week 7 | 讓學習者用表格逐步模擬 Page Replacement 過程；特別強調 Belady's Anomaly |
| Week 8 | 進行模擬考；請學習者自評哪些主題還不熟，制定最後補強清單 |

---

> 本文件由 study-plan skill 根據 `outputs/learner_requirements.md` 自動產生。
