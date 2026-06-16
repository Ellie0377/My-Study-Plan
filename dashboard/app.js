/* ===================================
   作業系統讀書計畫 Dashboard — app.js
   =================================== */

'use strict';

// ===== 1. LOAD DATA =====
// Progress data is embedded directly to avoid CORS issues when opening
// the HTML file locally via file:// protocol.
// To use an external JSON, replace DATA with a fetch() call.

const DATA = {
  "course": "作業系統（Operating Systems）",
  "totalWeeks": 8,
  "hoursPerWeek": 6,
  "totalHours": 48,
  "startDate": "2026-06-16",
  "weeks": [
    {
      "week": 1, "title": "作業系統概論與 System Call", "difficulty": 2,
      "goals": ["能說明 OS 的五大功能", "區分 Kernel/User Mode", "解釋 System Call 執行流程"],
      "days": [
        { "id": "w1d1", "label": "閱讀 OS 概論：定義、功能、種類；畫出系統架構圖", "done": false, "hours": 1.5 },
        { "id": "w1d2", "label": "學習 Kernel/User Mode 切換與 System Call 機制", "done": false, "hours": 1.5 },
        { "id": "w1d3", "label": "學習 Interrupt 與 Exception 差異；初步認識 Process vs Program vs Thread", "done": false, "hours": 1.0 },
        { "id": "w1d4", "label": "自我檢核：用自己的話回答本週 5 個核心問題", "done": false, "hours": 1.0 },
        { "id": "w1d5", "label": "練習概念辨識題；整理本週重點筆記", "done": false, "hours": 1.0 }
      ],
      "quizQuestions": [
        { "id": "q1-1", "type": "選擇題", "q": "下列哪一項不是作業系統的主要功能？", "options": ["(A) 行程管理", "(B) 記憶體管理", "(C) 應用程式開發", "(D) I/O 裝置管理"], "answer": "(C) 應用程式開發不是 OS 的主要功能，那是應用程式開發者負責的事。", "done": false },
        { "id": "q1-2", "type": "選擇題", "q": "當使用者程式需要讀取磁碟上的檔案時，必須透過哪種機制向 OS 提出請求？", "options": ["(A) Function Call", "(B) System Call", "(C) Interrupt", "(D) Context Switch"], "answer": "(B) System Call 是使用者程式向 OS 請求服務的正式介面，涉及 User Mode → Kernel Mode 的切換。", "done": false },
        { "id": "q1-3", "type": "簡答題", "q": "請說明 Kernel Mode 與 User Mode 的差異，並舉例說明哪些操作需要切換到 Kernel Mode。", "options": [], "answer": "Kernel Mode：擁有完整系統資源存取權，可執行特權指令（如直接操作硬體）。User Mode：受限制，不能直接存取硬體或 OS 核心記憶體。需要切換的操作：System Call（讀寫檔案）、I/O 操作、記憶體配置等。", "done": false }
      ],
      "reflectionQ": "如果沒有作業系統，應用程式開發者需要自行處理哪些問題？OS 最重要的價值是什麼？",
      "aiTip": "請 AI 用生活化比喻解釋 Kernel/User Mode 切換（如餐廳服務比喻）",
      "weakTopics": []
    },
    {
      "week": 2, "title": "Process、Thread 與 Context Switch", "difficulty": 3,
      "goals": ["能描述 Process 狀態轉換", "解釋 PCB 結構與 Context Switch 意義", "比較 Process vs Thread vs Program"],
      "days": [
        { "id": "w2d1", "label": "學習 Process 五種狀態；畫狀態轉換圖", "done": false, "hours": 1.5 },
        { "id": "w2d2", "label": "學習 PCB 結構；理解 Context Switch 流程與成本", "done": false, "hours": 1.5 },
        { "id": "w2d3", "label": "學習 Thread 概念；比較 Thread vs Process 記憶體共享方式", "done": false, "hours": 1.0 },
        { "id": "w2d4", "label": "製作 Program vs Process vs Thread 比較對照表", "done": false, "hours": 1.0 },
        { "id": "w2d5", "label": "自我檢核 + 小測驗 + 錯題整理", "done": false, "hours": 1.0 }
      ],
      "quizQuestions": [
        { "id": "q2-1", "type": "選擇題", "q": "Process 從 Running 進入 Waiting 狀態，最可能的原因是？", "options": ["(A) 被高優先權 Process 搶占", "(B) 發出 I/O 請求等待完成", "(C) Time Quantum 到期", "(D) Process 執行完畢"], "answer": "(B) 發出 I/O 請求後，Process 無法繼續執行，進入 Waiting 狀態等待 I/O 完成。", "done": false },
        { "id": "q2-2", "type": "選擇題", "q": "下列關於 Thread 的敘述，哪一項正確？", "options": ["(A) 同一 Process 內 Thread 不共享 Code Section", "(B) Thread 比 Process 需要更多 Context Switch 時間", "(C) 同一 Process 內的 Thread 共享 Heap 記憶體", "(D) 每個 Thread 都有獨立的 Process ID"], "answer": "(C) 同一 Process 內的 Thread 共享 Code、Data、Heap；各自有獨立的 Stack 和 Registers。", "done": false },
        { "id": "q2-3", "type": "簡答題", "q": "請說明 PCB 保存哪些資訊，並解釋為什麼 Context Switch 需要用到 PCB。", "options": [], "answer": "PCB 保存：PID、Process 狀態、CPU Registers、Program Counter、記憶體管理資訊、I/O 狀態等。Context Switch 時 OS 將目前 Process 的 PCB 儲存，載入下一個 Process 的 PCB，這樣才能在切換後從正確的位置繼續執行。", "done": false }
      ],
      "reflectionQ": "Context Switch 有時間成本。如果 Time Quantum 設得很小（如 1ms），Context Switch 頻率很高，對系統效能有什麼影響？如何在 Response Time 和 CPU 效率之間取得平衡？",
      "aiTip": "請 AI 畫出 Process 狀態轉換圖（Mermaid 語法）並解釋每個轉換條件",
      "weakTopics": []
    },
    {
      "week": 3, "title": "CPU Scheduling 演算法", "difficulty": 4,
      "goals": ["能計算 FCFS/SJF/RR/Priority 的等待時間", "能畫出 Gantt Chart", "比較各演算法優缺點"],
      "days": [
        { "id": "w3d1", "label": "學習 Scheduling 基本概念（Burst Time、Waiting Time、Turnaround Time）；練習 FCFS", "done": false, "hours": 1.5 },
        { "id": "w3d2", "label": "學習 SJF（Non-preemptive 與 Preemptive）；畫 Gantt Chart", "done": false, "hours": 1.5 },
        { "id": "w3d3", "label": "學習 Round Robin 與 Priority Scheduling", "done": false, "hours": 1.0 },
        { "id": "w3d4", "label": "綜合計算練習：用各演算法計算平均等待時間", "done": false, "hours": 1.5 },
        { "id": "w3d5", "label": "比較演算法優缺點；整理常考陷阱；錯題回顧", "done": false, "hours": 0.5 }
      ],
      "quizQuestions": [
        { "id": "q3-1", "type": "選擇題", "q": "哪種 Scheduling 演算法最可能造成 Starvation（飢餓）問題？", "options": ["(A) FCFS", "(B) Round Robin", "(C) Priority Scheduling（Non-preemptive）", "(D) FCFS with Aging"], "answer": "(C) Priority Scheduling 可能讓低優先權 Process 永遠等不到 CPU（Starvation）。Aging 技術可以解決此問題。", "done": false },
        { "id": "q3-2", "type": "選擇題", "q": "P1(BT=6)、P2(BT=2)、P3(BT=4) 同時在 t=0 到達，使用 Non-preemptive SJF，執行順序為何？", "options": ["(A) P1→P2→P3", "(B) P2→P3→P1", "(C) P3→P2→P1", "(D) P1→P3→P2"], "answer": "(B) Non-preemptive SJF 選 Burst Time 最短的優先執行，順序為 P2(2) → P3(4) → P1(6)。", "done": false },
        { "id": "q3-3", "type": "計算題", "q": "P1(AT=0,BT=5)、P2(AT=1,BT=3)、P3(AT=2,BT=4)，使用 Round Robin(q=2)，計算每個 Process 的 Waiting Time 與 Turnaround Time。", "options": [], "answer": "Gantt: P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-9), P3(9-11), P1(11-12), P3(12-13)。\nP1: TT=12, WT=7；P2: TT=8, WT=5；P3: TT=11, WT=7。平均 WT ≈ 6.33", "done": false }
      ],
      "reflectionQ": "在實際 OS 中（如 Linux）通常不只用單一排程演算法，而是使用 Multi-level Queue。為什麼一種演算法不夠用？不同類型的工作應如何差異化排程？",
      "aiTip": "請 AI 出一組 Scheduling 計算題並逐步說明 Gantt Chart 的畫法與計算方式",
      "weakTopics": ["SJF Preemptive 計算", "RR 時機點判斷"]
    },
    {
      "week": 4, "title": "同步問題、Semaphore 與 Monitor", "difficulty": 4,
      "goals": ["能識別 Race Condition", "正確寫出 Semaphore P/V 操作", "解析 Producer-Consumer 同步解法"],
      "days": [
        { "id": "w4d1", "label": "學習 Race Condition 與 Critical Section；理解 Mutual Exclusion 需求", "done": false, "hours": 1.5 },
        { "id": "w4d2", "label": "學習 Mutex Lock 與 Semaphore（P/V 操作）；練習判斷 P/V 順序", "done": false, "hours": 1.5 },
        { "id": "w4d3", "label": "學習 Monitor；理解 Producer-Consumer Problem 同步解法", "done": false, "hours": 1.0 },
        { "id": "w4d4", "label": "練習 Semaphore 應用題（至少 2 題）", "done": false, "hours": 1.5 },
        { "id": "w4d5", "label": "自我檢核 + 小測驗 + 錯題整理", "done": false, "hours": 0.5 }
      ],
      "quizQuestions": [
        { "id": "q4-1", "type": "選擇題", "q": "哪種情況不會導致 Race Condition？", "options": ["(A) 兩執行緒同時「只讀」同一個變數", "(B) 一個執行緒讀取、另一個同時寫入同一變數", "(C) 兩個執行緒同時執行 counter++", "(D) 兩個執行緒同時向沒有鎖保護的佇列插入元素"], "answer": "(A) 兩個執行緒同時「只讀」不會修改共享資料，因此不會產生 Race Condition。有寫入操作且沒有保護才會發生。", "done": false },
        { "id": "q4-2", "type": "選擇題", "q": "Semaphore S 初始值為 1，執行 P(S) 後，S 的值變為何？", "options": ["(A) 0", "(B) 1", "(C) 2", "(D) -1"], "answer": "(A) P(S) 相當於 S = S - 1，所以 1 - 1 = 0。S = 0 表示資源已被占用，下一個執行 P(S) 的 Thread 將被阻塞。", "done": false },
        { "id": "q4-3", "type": "應用題", "q": "使用 Semaphore 解決 Producer-Consumer（Bounded Buffer 大小為 N）。請寫出三個 Semaphore 的名稱、初始值，及 Producer 和 Consumer 各自的 P/V 操作順序。", "options": [], "answer": "三個 Semaphore：\n• mutex = 1（互斥存取 Buffer）\n• empty = N（空格數）\n• full = 0（已有資料數）\n\nProducer：P(empty) → P(mutex) → 放入資料 → V(mutex) → V(full)\nConsumer：P(full) → P(mutex) → 取出資料 → V(mutex) → V(empty)", "done": false }
      ],
      "reflectionQ": "Thread A 先 Lock mutex1 再嘗試 Lock mutex2，Thread B 先 Lock mutex2 再嘗試 Lock mutex1，可能發生什麼問題？這個問題屬於哪個主題？",
      "aiTip": "請 AI 檢查自己寫的 Semaphore P/V 解法是否正確，並指出常見的錯誤模式",
      "weakTopics": ["P/V 操作順序", "Monitor vs Semaphore 差異"]
    },
    {
      "week": 5, "title": "Deadlock 與處理策略", "difficulty": 3,
      "goals": ["能說明 Deadlock 四個必要條件", "執行 Banker's Algorithm 基本計算", "比較四種處理策略"],
      "days": [
        { "id": "w5d1", "label": "學習 Deadlock 四個必要條件；練習判斷情境是否滿足條件", "done": false, "hours": 1.5 },
        { "id": "w5d2", "label": "學習 RAG；判斷 Deadlock 是否存在（Single/Multi-instance）", "done": false, "hours": 1.5 },
        { "id": "w5d3", "label": "學習 Deadlock Prevention 與 Avoidance（Banker's Algorithm）", "done": false, "hours": 1.0 },
        { "id": "w5d4", "label": "學習 Deadlock Detection 與 Recovery；比較四種策略優缺點", "done": false, "hours": 1.0 },
        { "id": "w5d5", "label": "自我檢核 + 小測驗 + 錯題整理", "done": false, "hours": 1.0 }
      ],
      "quizQuestions": [
        { "id": "q5-1", "type": "選擇題", "q": "Deadlock 四個必要條件中，哪個最容易透過「讓資源可被搶占」來破壞？", "options": ["(A) Mutual Exclusion", "(B) Hold and Wait", "(C) No Preemption", "(D) Circular Wait"], "answer": "(C) No Preemption — 允許 OS 強制搶占已分配的資源，就能破壞這個條件。代價是需要 Rollback 機制。", "done": false },
        { "id": "q5-2", "type": "選擇題", "q": "在 RAG 中若存在 Cycle，且每種資源只有一個 Instance，則？", "options": ["(A) 一定發生 Deadlock", "(B) 可能發生 Deadlock", "(C) 一定不發生 Deadlock", "(D) 需要用 Banker's Algorithm 判斷"], "answer": "(A) 若每種資源只有一個 Instance，RAG 存在 Cycle 則一定發生 Deadlock。多 Instance 時 Cycle 不一定代表 Deadlock。", "done": false },
        { "id": "q5-3", "type": "簡答題", "q": "請比較 Deadlock Prevention 和 Deadlock Avoidance 的差異，並各舉一個實際做法。", "options": [], "answer": "Prevention：靜態地破壞四個必要條件之一，例如要求 Process 一次申請所有需要的資源（破壞 Hold and Wait）。保守，資源使用率低。\nAvoidance：動態地在每次資源分配前判斷是否仍處於 Safe State，例如 Banker's Algorithm。靈活但需要事先知道每個 Process 的最大資源需求。", "done": false }
      ],
      "reflectionQ": "Deadlock Detection + Recovery 等到 Deadlock 真的發生才處理。什麼樣的系統適合這種策略？和 Prevention 或 Avoidance 相比，優缺點是什麼？",
      "aiTip": "請 AI 設計一個情境題：「以下資源分配表是否會發生 Deadlock？」，並要求 AI 說明判斷過程",
      "weakTopics": []
    },
    {
      "week": 6, "title": "記憶體管理、Paging 與 TLB", "difficulty": 4,
      "goals": ["解釋 Logical/Physical Address 差異", "畫出 Paging + TLB 位址轉換流程", "計算 EAT"],
      "days": [
        { "id": "w6d1", "label": "學習 Logical vs Physical Address；Address Binding 三個時期", "done": false, "hours": 1.5 },
        { "id": "w6d2", "label": "學習 Paging：Page/Frame/Page Table 結構；畫位址轉換圖", "done": false, "hours": 1.5 },
        { "id": "w6d3", "label": "學習 TLB：Hit vs Miss；計算 EAT（Effective Access Time）", "done": false, "hours": 1.0 },
        { "id": "w6d4", "label": "學習 Segmentation；比較 Paging vs Segmentation", "done": false, "hours": 1.0 },
        { "id": "w6d5", "label": "計算練習（Paging + TLB）；自我檢核 + 錯題整理", "done": false, "hours": 1.0 }
      ],
      "quizQuestions": [
        { "id": "q6-1", "type": "選擇題", "q": "在 Paging 系統中，Logical Address 由哪兩部分組成？", "options": ["(A) Segment Number + Offset", "(B) Page Number + Offset", "(C) Frame Number + Offset", "(D) Base Address + Limit"], "answer": "(B) Paging 中，Logical Address = Page Number（高位元）+ Offset（低位元）。Page Number 用來查 Page Table，Offset 保持不變。", "done": false },
        { "id": "q6-2", "type": "計算題", "q": "TLB Hit Rate = 90%，TLB 存取時間 = 10 ns，Memory 存取時間 = 100 ns。EAT = ？", "options": ["(A) 100 ns", "(B) 110 ns", "(C) 120 ns", "(D) 190 ns"], "answer": "(C) 120 ns。\nEAT = 0.9 × (10 + 100) + 0.1 × (10 + 100 + 100)\n     = 0.9 × 110 + 0.1 × 210\n     = 99 + 21 = 120 ns", "done": false },
        { "id": "q6-3", "type": "計算題", "q": "Page Size = 4KB，邏輯位址 0x00003ABC 的 Page Number 和 Offset 各是多少？若 Page 3 對應 Frame 5，實體位址是什麼？", "options": [], "answer": "Page Size = 4KB = 2¹²，所以 Offset 使用低 12 bits。\nPage Number = 0x00003ABC >> 12 = 0x3 = 3\nOffset = 0xABC = 2748\nFrame 5 的起始位址 = 5 × 4096 = 20480 = 0x5000\n實體位址 = 0x5000 + 0xABC = 0x5ABC", "done": false }
      ],
      "reflectionQ": "TLB 的大小（項目數）增加，Hit Rate 提升但硬體成本增加。如何在效能與成本之間取得合理平衡？現代處理器的 TLB 設計思路是什麼？",
      "aiTip": "請 AI 出一道 Paging 位址計算題，並要求逐步說明每個計算步驟（含 TLB Hit/Miss 兩種情況）",
      "weakTopics": ["EAT 計算", "Page Number vs Offset 位元數計算"]
    },
    {
      "week": 7, "title": "Virtual Memory 與 Page Replacement", "difficulty": 5,
      "goals": ["模擬 FIFO/LRU/Optimal Page Replacement 過程", "說明 Thrashing", "理解 Belady's Anomaly"],
      "days": [
        { "id": "w7d1", "label": "學習 Virtual Memory 概念；理解 Demand Paging 運作流程", "done": false, "hours": 1.5 },
        { "id": "w7d2", "label": "學習 Page Fault 處理流程；學習 FIFO Page Replacement 並練習計算", "done": false, "hours": 1.5 },
        { "id": "w7d3", "label": "學習 LRU 與 Optimal Page Replacement；練習計算", "done": false, "hours": 1.5 },
        { "id": "w7d4", "label": "比較三種演算法差異；理解 Belady's Anomaly；學習 Thrashing", "done": false, "hours": 1.0 },
        { "id": "w7d5", "label": "綜合計算練習（Reference String）；自我檢核 + 錯題整理", "done": false, "hours": 0.5 }
      ],
      "quizQuestions": [
        { "id": "q7-1", "type": "選擇題", "q": "哪種 Page Replacement 演算法能保證最少 Page Fault 次數，但實際上無法實作？", "options": ["(A) FIFO", "(B) LRU", "(C) Optimal (OPT)", "(D) Clock"], "answer": "(C) Optimal — 需要預知未來的頁面存取順序才能選「未來最久不會用到的頁面」替換，現實中無法實作，但可作為評估其他演算法的基準。", "done": false },
        { "id": "q7-2", "type": "選擇題", "q": "以下關於 Belady's Anomaly 的敘述，哪一個正確？", "options": ["(A) LRU 演算法會發生 Belady's Anomaly", "(B) Optimal 演算法會發生 Belady's Anomaly", "(C) FIFO 增加 Frame 數時，Page Fault 次數可能反而增加", "(D) 所有 Page Replacement 演算法都會發生 Belady's Anomaly"], "answer": "(C) Belady's Anomaly 是 FIFO 演算法特有的現象：增加 Frame 數在某些 Reference String 下反而增加 Page Fault 次數。LRU 和 Optimal 不會發生。", "done": false },
        { "id": "q7-3", "type": "簡答題", "q": "請說明 Thrashing 是什麼，為什麼發生，以及 OS 可以採用哪些策略來避免？", "options": [], "answer": "Thrashing：Process 幾乎全部時間都在處理 Page Fault（換頁），幾乎沒有時間真正執行工作，導致 CPU 使用率極低。\n\n原因：同時執行的 Process 太多，每個 Process 分配到的 Frame 太少，無法容納其工作集（Working Set）。\n\n避免策略：\n1. Working Set Model：追蹤每個 Process 的工作集大小，確保分配足夠 Frame\n2. Page Fault Frequency：監控 Page Fault 頻率，動態調整 Frame 分配\n3. 減少同時執行的 Process 數量（暫停部分 Process）", "done": false }
      ],
      "reflectionQ": "Virtual Memory 讓程式可以「感覺上」擁有比實體記憶體更大的空間，但 Disk 和 RAM 之間的資料交換（Swapping）會很慢。Virtual Memory 在哪些情境下是值得的取捨？哪些情境下可能造成問題？",
      "aiTip": "請 AI 模擬 Reference String 的 FIFO、LRU、Optimal 計算過程，並用表格呈現每個時間點的 Frame 內容",
      "weakTopics": ["LRU vs LFU 差異", "Belady's Anomaly 原理與適用範圍"]
    },
    {
      "week": 8, "title": "檔案系統、I/O 管理與總複習", "difficulty": 3,
      "goals": ["比較三種 File Allocation 方式", "說明 DMA 功能", "完成全科模擬考並整理弱點"],
      "days": [
        { "id": "w8d1", "label": "學習 File System：File Allocation 三種方式；Inode 結構", "done": false, "hours": 1.5 },
        { "id": "w8d2", "label": "學習 Free Space Management；I/O 裝置、Device Driver、DMA", "done": false, "hours": 1.0 },
        { "id": "w8d3", "label": "學習 Disk Scheduling（SSTF、SCAN、C-SCAN）並練習計算", "done": false, "hours": 1.0 },
        { "id": "w8d4", "label": "全科模擬考（覆蓋 Week 1～7 重點題型）", "done": false, "hours": 1.5 },
        { "id": "w8d5", "label": "弱點主題補強 + 整理最終複習清單", "done": false, "hours": 1.0 }
      ],
      "quizQuestions": [
        { "id": "q8-1", "type": "選擇題", "q": "哪種 File Allocation 方式支援最高效率的隨機存取（Random Access）？", "options": ["(A) Contiguous Allocation", "(B) Linked Allocation", "(C) Indexed Allocation", "(D) A 和 C 都適合"], "answer": "(C) Indexed Allocation — 透過 Index Block 可以直接定位任意 Block，支援高效隨機存取。Linked Allocation 需要循序存取，隨機存取效率差。", "done": false },
        { "id": "q8-2", "type": "選擇題", "q": "DMA（Direct Memory Access）的主要功能是什麼？", "options": ["(A) 讓 CPU 直接管理所有 I/O 操作", "(B) 讓 I/O 裝置繞過 CPU 直接與記憶體傳輸資料，減少 CPU 負擔", "(C) 加速 CPU 與 Cache 之間的資料傳輸", "(D) 管理多個 Process 對 I/O 裝置的競爭"], "answer": "(B) DMA 讓 I/O 裝置（如磁碟控制器）可以直接存取記憶體，不需要 CPU 介入每個位元組的傳輸。傳輸完成後再發出 Interrupt 通知 CPU。", "done": false },
        { "id": "q8-3", "type": "整合題", "q": "整合比較題：(a) Paging vs Segmentation，(b) Semaphore vs Monitor，(c) Deadlock Prevention vs Avoidance", "options": [], "answer": "(a) Paging：固定大小，無 External Fragmentation，有 Internal Fragmentation。Segmentation：依語意分段，有 External Fragmentation，無 Internal Fragmentation。\n\n(b) Semaphore：低階工具，P/V 操作容易誤用。Monitor：高階語言結構，自動提供互斥，較安全。\n\n(c) Prevention：靜態破壞必要條件，保守，資源使用率低。Avoidance：動態判斷 Safe State，靈活但需要事先知道最大需求。", "done": false }
      ],
      "reflectionQ": "回顧這 8 週的學習，哪一個作業系統主題讓你覺得最難理解？難點的根源是什麼（概念太抽象、計算太複雜、還是容易和其他概念混淆）？你會如何繼續強化這個部分？",
      "aiTip": "請 AI 產生全科考前複習清單（依主題分類，標出高頻考點與常見陷阱）",
      "weakTopics": []
    }
  ]
};

// ===== 2. STATE =====
let state = {
  currentWeek: 1,
  currentSection: 'overview',
};

// Load persisted state from localStorage
function loadState() {
  try {
    const saved = localStorage.getItem('os_dashboard_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge done states back into DATA
      parsed.tasks?.forEach(t => {
        const week = DATA.weeks.find(w => w.days.some(d => d.id === t.id));
        if (week) {
          const day = week.days.find(d => d.id === t.id);
          if (day) day.done = t.done;
        }
      });
      parsed.quizzes?.forEach(q => {
        const week = DATA.weeks.find(w => w.quizQuestions.some(qq => qq.id === q.id));
        if (week) {
          const quiz = week.quizQuestions.find(qq => qq.id === q.id);
          if (quiz) quiz.done = q.done;
        }
      });
      if (parsed.currentWeek) state.currentWeek = parsed.currentWeek;
    }
  } catch (e) { /* ignore */ }
}

function saveState() {
  const tasks = DATA.weeks.flatMap(w => w.days.map(d => ({ id: d.id, done: d.done })));
  const quizzes = DATA.weeks.flatMap(w => w.quizQuestions.map(q => ({ id: q.id, done: q.done })));
  localStorage.setItem('os_dashboard_state', JSON.stringify({ tasks, quizzes, currentWeek: state.currentWeek }));
}

// ===== 3. CALCULATIONS =====
function getWeekStats(week) {
  const total = week.days.length;
  const done  = week.days.filter(d => d.done).length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, pct };
}

function getOverallStats() {
  let totalTasks = 0, doneTasks = 0, doneQuizzes = 0, totalQuizzes = 0, doneWeeks = 0;
  DATA.weeks.forEach(w => {
    const s = getWeekStats(w);
    totalTasks  += s.total;
    doneTasks   += s.done;
    if (s.pct === 100) doneWeeks++;
    totalQuizzes += w.quizQuestions.length;
    doneQuizzes  += w.quizQuestions.filter(q => q.done).length;
  });
  const pct = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);
  return { totalTasks, doneTasks, doneQuizzes, totalQuizzes, doneWeeks, pct };
}

// ===== 4. RENDER OVERVIEW =====
function renderOverview() {
  const stats = getOverallStats();

  // Stat cards
  document.getElementById('statDoneNum').textContent  = stats.doneTasks;
  document.getElementById('statTotalNum').textContent = stats.totalTasks;
  document.getElementById('statQuizNum').textContent  = `${stats.doneQuizzes}/${stats.totalQuizzes}`;
  document.getElementById('statWeekNum').textContent  = `${stats.doneWeeks}/8`;

  // Overall progress bar
  const bar = document.getElementById('overallBar');
  const pctEl = document.getElementById('overallPct');
  bar.style.width = stats.pct + '%';
  pctEl.textContent = stats.pct + '%';

  const note = document.getElementById('progressNote');
  if (stats.pct === 0) note.textContent = '尚未開始任何任務。加油！🚀';
  else if (stats.pct < 30) note.textContent = `已完成 ${stats.doneTasks} 個任務，繼續保持！💪`;
  else if (stats.pct < 70) note.textContent = `進度不錯！已完成 ${stats.doneTasks} 個任務，超過一半了！🔥`;
  else if (stats.pct < 100) note.textContent = `即將完成！剩下 ${stats.totalTasks - stats.doneTasks} 個任務，衝刺！🏁`;
  else note.textContent = '所有任務已完成！準備好迎接考試了！🎉';

  // Overall badge
  document.getElementById('overallBadge').textContent = `整體進度 ${stats.pct}%`;

  // Week grid
  const grid = document.getElementById('weekGrid');
  grid.innerHTML = '';
  DATA.weeks.forEach(w => {
    const s = getWeekStats(w);
    const tile = document.createElement('div');
    tile.className = `week-tile${s.pct === 100 ? ' done' : s.pct > 0 ? ' partial' : ''}`;
    tile.innerHTML = `
      <div class="week-tile-num">第 ${w.week} 週</div>
      <div class="week-tile-title">${w.title}</div>
      <div class="week-tile-bar-wrap"><div class="week-tile-bar" style="width:${s.pct}%"></div></div>
      <div class="week-tile-pct">${s.done}/${s.total} 任務完成 · ${s.pct}%</div>
    `;
    tile.onclick = () => { selectWeek(w.week); showSection('tasks'); };
    grid.appendChild(tile);
  });

  // Difficulty list
  const diffList = document.getElementById('difficultyList');
  diffList.innerHTML = '';
  DATA.weeks.forEach(w => {
    const stars = '★'.repeat(w.difficulty) + '☆'.repeat(5 - w.difficulty);
    const row = document.createElement('div');
    row.className = 'diff-row';
    row.innerHTML = `
      <span class="diff-week">第 ${w.week} 週</span>
      <span class="diff-title">${w.title}</span>
      <span class="diff-stars">${stars}</span>
    `;
    diffList.appendChild(row);
  });
}

// ===== 5. RENDER WEEK CHIPS =====
function renderWeekChips() {
  const container = document.getElementById('weekChips');
  container.innerHTML = '';
  DATA.weeks.forEach(w => {
    const s = getWeekStats(w);
    const chip = document.createElement('button');
    chip.className = `week-chip${w.week === state.currentWeek ? ' selected' : s.pct === 100 ? ' completed' : s.pct > 0 ? ' partial' : ''}`;
    chip.textContent = `W${w.week}`;
    chip.id = `chip-w${w.week}`;
    chip.onclick = () => selectWeek(w.week);
    container.appendChild(chip);
  });
}

function selectWeek(num) {
  state.currentWeek = num;
  saveState();
  // Update chip styles
  document.querySelectorAll('.week-chip').forEach(c => c.classList.remove('selected'));
  const sel = document.getElementById(`chip-w${num}`);
  if (sel) sel.classList.add('selected');
  // Re-render current section
  renderCurrentWeekContent();
}

// ===== 6. RENDER TASKS =====
function renderTasks() {
  const week = DATA.weeks[state.currentWeek - 1];
  const s = getWeekStats(week);

  document.getElementById('taskWeekTitle').textContent = `第 ${week.week} 週：${week.title}`;
  document.getElementById('taskWeekPct').textContent   = `${s.pct}% 完成`;

  // Goals
  const goalsEl = document.getElementById('taskGoals');
  goalsEl.innerHTML = week.goals.map(g => `<span class="goal-chip">✓ ${g}</span>`).join('');

  // Task list
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  week.days.forEach(day => {
    const item = document.createElement('div');
    item.className = `task-item${day.done ? ' done' : ''}`;
    item.innerHTML = `
      <div class="task-check">${day.done ? '✓' : ''}</div>
      <div class="task-body">
        <div class="task-label">${day.label}</div>
        <div class="task-hours">預估時間：${day.hours} 小時</div>
      </div>
    `;
    item.onclick = () => toggleTask(week.week, day.id);
    taskList.appendChild(item);
  });

  // Progress bar
  const taskBar = document.getElementById('taskBar');
  taskBar.style.width = s.pct + '%';
}

function toggleTask(weekNum, dayId) {
  const week = DATA.weeks[weekNum - 1];
  const day  = week.days.find(d => d.id === dayId);
  if (day) { day.done = !day.done; saveState(); refreshAll(); }
}

// ===== 7. RENDER QUIZ =====
function renderQuiz() {
  const week = DATA.weeks[state.currentWeek - 1];
  const done  = week.quizQuestions.filter(q => q.done).length;
  const total = week.quizQuestions.length;

  document.getElementById('quizWeekTitle').textContent = `第 ${week.week} 週：${week.title} 小測驗`;
  document.getElementById('quizWeekPct').textContent   = `${done} / ${total} 題已完成`;

  const list = document.getElementById('quizList');
  list.innerHTML = '';

  week.quizQuestions.forEach(q => {
    const card = document.createElement('div');
    card.className = `quiz-card${q.done ? ' done' : ''}`;

    const badgeClass = q.type === '選擇題' ? '' : q.type === '簡答題' ? '' : q.type === '應用題' ? 'apply' : 'reflect';
    const typeIcon = q.type === '選擇題' ? '🔤' : q.type === '計算題' ? '🧮' : q.type === '應用題' ? '🔧' : '✍️';

    const optionsHTML = q.options.length > 0
      ? `<div class="quiz-options">${q.options.map(o => `<div class="quiz-option">${o}</div>`).join('')}</div>`
      : '';

    const answerId = `ans-${q.id}`;

    card.innerHTML = `
      <div class="quiz-meta">
        <span class="quiz-type-badge ${badgeClass}">${typeIcon} ${q.type}</span>
        <button class="quiz-done-btn" onclick="toggleQuiz(${week.week}, '${q.id}')">${q.done ? '✓ 已完成' : '標記完成'}</button>
      </div>
      <div class="quiz-q">${q.q}</div>
      ${optionsHTML}
      <button class="quiz-answer-toggle" onclick="toggleAnswer('${answerId}')">查看參考答案 ▼</button>
      <div class="quiz-answer-box" id="${answerId}">${q.answer.replace(/\n/g, '<br>')}</div>
    `;
    list.appendChild(card);
  });
}

function toggleQuiz(weekNum, qId) {
  const week = DATA.weeks[weekNum - 1];
  const q = week.quizQuestions.find(qq => qq.id === qId);
  if (q) { q.done = !q.done; saveState(); refreshAll(); }
}

function toggleAnswer(id) {
  const box = document.getElementById(id);
  if (box) box.classList.toggle('visible');
}

// ===== 8. RENDER REFLECT =====
function renderReflect() {
  const week = DATA.weeks[state.currentWeek - 1];
  document.getElementById('reflectWeekTitle').textContent = `第 ${week.week} 週：${week.title} 反思問題`;
  document.getElementById('reflectBox').innerHTML = `「${week.reflectionQ}」`;

  const allEl = document.getElementById('allReflect');
  allEl.innerHTML = '';
  DATA.weeks.forEach(w => {
    const row = document.createElement('div');
    row.className = 'reflect-row';
    row.innerHTML = `<span class="reflect-week-num">W${w.week}</span><span class="reflect-text">${w.reflectionQ}</span>`;
    allEl.appendChild(row);
  });
}

// ===== 9. RENDER WEAK TOPICS =====
function renderWeak() {
  const list = document.getElementById('weakList');
  list.innerHTML = '';
  const allWeak = DATA.weeks.flatMap(w => w.weakTopics.map(t => ({ week: w.week, topic: t })));
  if (allWeak.length === 0) {
    list.innerHTML = `<div class="no-weak">✅ 目前沒有標記需要補強的主題！請持續更新。</div>`;
  } else {
    allWeak.forEach(item => {
      const el = document.createElement('div');
      el.className = 'weak-item';
      el.innerHTML = `<span class="weak-week-tag">第 ${item.week} 週</span><span class="weak-topic-text">⚠️ ${item.topic}</span>`;
      list.appendChild(el);
    });
  }
}

// ===== 10. SIDEBAR AI TIP =====
function updateAiTip() {
  const week = DATA.weeks[state.currentWeek - 1];
  document.getElementById('sidebarAiTip').textContent = week.aiTip;
}

// ===== 11. SECTION NAVIGATION =====
function showSection(name) {
  state.currentSection = name;
  // Hide all
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  // Show target
  const sec = document.getElementById(`section-${name}`);
  if (sec) sec.classList.add('active');
  const btn = document.getElementById(`nav-${name}`);
  if (btn) btn.classList.add('active');
  // Update title
  const titles = { overview: '學習總覽', tasks: '每週任務', quiz: '小測驗', reflect: '反思問題', weak: '補強提示' };
  document.getElementById('sectionTitle').textContent = titles[name] || '';
  // Render content
  renderCurrentWeekContent();
}

function renderCurrentWeekContent() {
  renderWeekChips();
  updateAiTip();
  if (state.currentSection === 'overview') renderOverview();
  else if (state.currentSection === 'tasks')   renderTasks();
  else if (state.currentSection === 'quiz')    renderQuiz();
  else if (state.currentSection === 'reflect') renderReflect();
  else if (state.currentSection === 'weak')    renderWeak();
}

function refreshAll() {
  renderCurrentWeekContent();
  // Also update overview stats in badge regardless
  const stats = getOverallStats();
  document.getElementById('overallBadge').textContent = `整體進度 ${stats.pct}%`;
}

// ===== 12. INIT =====
function init() {
  loadState();
  renderOverview();
  renderWeekChips();
  updateAiTip();
  showSection('overview');
}

document.addEventListener('DOMContentLoaded', init);
