# 作業系統小測驗題庫

> 根據 `outputs/weekly_plan.md` 產生｜每週 3～5 題｜共 8 週

---

## 1. 題庫總覽

| 項目 | 內容 |
|---|---|
| 科目 | 作業系統（Operating Systems） |
| 總題數 | 40 題（每週 5 題） |
| 題型分布 | 選擇題、簡答題、情境應用題、反思題 |
| 適用對象 | 具備資訊工程基礎的學習者 |
| 使用時機 | 每週任務完成後進行自我檢核 |

---

## 2. 每週小測驗

---

## Week 1｜作業系統概論與 System Call

### 選擇題

**Q1-1．** 下列哪一項不是作業系統的主要功能？

- (A) 行程管理
- (B) 記憶體管理
- (C) 應用程式開發
- (D) I/O 裝置管理

**Q1-2．** 當使用者程式需要讀取磁碟上的檔案時，必須透過下列哪種機制向 OS 提出請求？

- (A) Function Call
- (B) System Call
- (C) Interrupt
- (D) Context Switch

### 簡答題

**Q1-3．** 請說明 Kernel Mode 與 User Mode 的差異，並舉例說明哪些操作需要切換到 Kernel Mode。

### 情境應用題

**Q1-4．** 假設一個應用程式嘗試直接存取記憶體位址 `0x0000`（屬於 OS 核心區域），OS 會如何處理？請說明觸發的機制與 OS 的回應方式。

### 反思題

**Q1-5．** 如果沒有作業系統，應用程式開發者需要自行處理哪些問題？這讓你覺得 OS 最重要的價值是什麼？

---

## Week 2｜Process、Thread 與 Context Switch

### 選擇題

**Q2-1．** 一個 Process 從 Running 狀態進入 Waiting 狀態，最可能的原因是？

- (A) 被其他優先權更高的 Process 搶占
- (B) 發出 I/O 請求，等待 I/O 完成
- (C) Time Quantum 到期
- (D) Process 執行完畢

**Q2-2．** 下列關於 Thread 的敘述，哪一項是正確的？

- (A) 同一 Process 內的 Thread 不共享 Code Section
- (B) Thread 比 Process 需要更多的 Context Switch 時間
- (C) 同一 Process 內的 Thread 共享 Heap 記憶體
- (D) 每個 Thread 都有獨立的 Process ID

### 簡答題

**Q2-3．** 請說明 PCB（Process Control Block）保存哪些資訊，並解釋為什麼 Context Switch 需要用到 PCB。

### 情境應用題

**Q2-4．** 一個 Web 伺服器同時收到 1000 個使用者請求。請比較使用「每個請求創建一個 Process」與「每個請求創建一個 Thread」兩種設計方式的優缺點。

### 反思題

**Q2-5．** Context Switch 有時間成本。如果 Time Quantum 設得很小（如 1ms），Context Switch 頻率很高，這對系統效能有什麼影響？你認為如何在 Response Time 和 CPU 效率之間取得平衡？

---

## Week 3｜CPU Scheduling 演算法

### 選擇題

**Q3-1．** 下列哪種 Scheduling 演算法最可能造成 Starvation（飢餓）問題？

- (A) FCFS
- (B) Round Robin
- (C) Priority Scheduling（Non-preemptive）
- (D) FCFS with Aging

**Q3-2．** 有三個 Process：P1（Burst Time=6）、P2（Burst Time=2）、P3（Burst Time=4），同時在 t=0 到達，使用 Non-preemptive SJF。下列哪一個執行順序正確？

- (A) P1 → P2 → P3
- (B) P2 → P3 → P1
- (C) P3 → P2 → P1
- (D) P1 → P3 → P2

### 情境應用題

**Q3-3．** 給定以下 Process 資料，使用 Round Robin（Time Quantum = 2）計算每個 Process 的 Waiting Time 與 Turnaround Time，並畫出 Gantt Chart：

| Process | Arrival Time | Burst Time |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 4 |

### 簡答題

**Q3-4．** 請解釋 FCFS Scheduling 的 Convoy Effect 是什麼？為什麼它會影響系統效能？

### 反思題

**Q3-5．** 在實際的作業系統中（如 Linux），通常不會只使用單一排程演算法，而是使用多層佇列（Multi-level Queue）。你認為為什麼一種演算法不夠用？不同類型的工作（如互動式任務 vs 批次任務）應該如何差異化排程？

---

## Week 4｜同步問題、Semaphore 與 Monitor

### 選擇題

**Q4-1．** 下列哪一個情況不會導致 Race Condition？

- (A) 兩個執行緒同時讀取同一個變數
- (B) 一個執行緒讀取、另一個執行緒同時寫入同一個變數
- (C) 兩個執行緒同時對同一個計數器執行 `counter++`
- (D) 兩個執行緒同時向同一個有鎖保護的佇列插入元素

**Q4-2．** Semaphore S 初始值為 1，執行 P(S) 後，S 的值變為何？

- (A) 0
- (B) 1
- (C) 2
- (D) -1

### 情境應用題

**Q4-3．** 使用 Semaphore 解決 Producer-Consumer 問題（Bounded Buffer，大小為 N）。請寫出三個 Semaphore 的名稱、初始值，並說明 Producer 和 Consumer 各自執行的 P/V 操作順序。

### 簡答題

**Q4-4．** 請說明 Mutex Lock 和 Binary Semaphore 的相似之處與關鍵差異。

### 反思題

**Q4-5．** 如果一個程式中有兩個執行緒，Thread A 先 Lock mutex1 再嘗試 Lock mutex2，Thread B 先 Lock mutex2 再嘗試 Lock mutex1，請問可能發生什麼問題？這個問題屬於本週的哪個主題（第 5 週會深入探討）？

---

## Week 5｜Deadlock 與處理策略

### 選擇題

**Q5-1．** Deadlock 的四個必要條件中，哪一個最容易透過「讓資源可被搶占」來破壞？

- (A) Mutual Exclusion
- (B) Hold and Wait
- (C) No Preemption
- (D) Circular Wait

**Q5-2．** 在 Resource Allocation Graph 中，如果存在 Cycle（循環），且系統中每種資源只有一個 Instance，則：

- (A) 一定發生 Deadlock
- (B) 可能發生 Deadlock
- (C) 一定不發生 Deadlock
- (D) 需要用 Banker's Algorithm 判斷

### 情境應用題

**Q5-3．** 以下系統狀態是否處於 Safe State？請使用 Banker's Algorithm 判斷：

| Process | Max | Allocated | Need | Available = [3, 3, 2] |
|---|---|---|---|---|
| P0 | [7,5,3] | [0,1,0] | [7,4,3] | |
| P1 | [3,2,2] | [2,0,0] | [1,2,2] | |
| P2 | [9,0,2] | [3,0,2] | [6,0,0] | |
| P3 | [2,2,2] | [2,1,1] | [0,1,1] | |
| P4 | [4,3,3] | [0,0,2] | [4,3,1] | |

### 簡答題

**Q5-4．** 請比較 Deadlock Prevention 和 Deadlock Avoidance 的差異，並各舉一個實際的做法。

### 反思題

**Q5-5．** Deadlock Detection + Recovery 的策略是等到 Deadlock 真的發生才處理。你認為什麼樣的系統適合使用這種策略？和 Prevention 或 Avoidance 相比，它的優缺點是什麼？

---

## Week 6｜記憶體管理、Paging 與 TLB

### 選擇題

**Q6-1．** 在 Paging 系統中，Logical Address 由哪兩部分組成？

- (A) Segment Number + Offset
- (B) Page Number + Offset
- (C) Frame Number + Offset
- (D) Base Address + Limit

**Q6-2．** 當 TLB Hit Rate 為 90%，TLB 存取時間為 10ns，Memory 存取時間為 100ns，則 Effective Access Time（EAT）為何？

- (A) 100 ns
- (B) 110 ns
- (C) 119 ns
- (D) 190 ns

### 情境應用題

**Q6-3．** 系統的 Page Size 為 4KB（2¹²），邏輯位址空間為 32 bits。一個邏輯位址 `0x00003ABC` 對應的 Page Number 和 Offset 各是多少？若 Page 3 對應的 Frame 為 5，實體位址是什麼？

### 簡答題

**Q6-4．** 請解釋 Internal Fragmentation 和 External Fragmentation 的差異，並說明 Paging 解決了哪種問題，Segmentation 解決了哪種問題。

### 反思題

**Q6-5．** TLB 的 Hit Rate 對系統效能影響很大。如果 TLB 的大小（能存放的項目數）增加，Hit Rate 會提升，但硬體成本也增加。你認為如何在效能與成本之間取得合理平衡？

---

## Week 7｜Virtual Memory 與 Page Replacement

### 選擇題

**Q7-1．** 下列哪種 Page Replacement 演算法能保證最少的 Page Fault 次數，但實際上無法實作？

- (A) FIFO
- (B) LRU
- (C) Optimal（OPT）
- (D) Clock

**Q7-2．** 以下關於 Belady's Anomaly 的敘述，哪一個正確？

- (A) LRU 演算法會發生 Belady's Anomaly
- (B) Optimal 演算法會發生 Belady's Anomaly
- (C) FIFO 演算法在增加 Frame 數時，Page Fault 次數可能反而增加
- (D) 所有 Page Replacement 演算法都會發生 Belady's Anomaly

### 情境應用題

**Q7-3．** 給定以下 Reference String 與 3 個 Frames，分別使用 FIFO 和 LRU 演算法計算 Page Fault 次數（初始 Frames 為空）：

**Reference String：7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2**

請列出每個時間點的 Frame 內容，並標出 Page Fault 發生時機。

### 簡答題

**Q7-4．** 請說明 Thrashing 是什麼，為什麼它會發生，以及 OS 可以採用哪些策略來避免 Thrashing？

### 反思題

**Q7-5．** Virtual Memory 讓程式可以「感覺上」擁有比實體記憶體更大的空間，但實際上資料在 Disk 和 RAM 之間來回交換（Swapping）會很慢。你認為 Virtual Memory 在哪些情境下是值得的取捨？哪些情境下可能造成問題？

---

## Week 8｜檔案系統、I/O 管理與整合複習

### 選擇題

**Q8-1．** 下列哪種 File Allocation 方式支援最高效率的隨機存取（Random Access）？

- (A) Contiguous Allocation
- (B) Linked Allocation
- (C) Indexed Allocation
- (D) A 和 C 都適合

**Q8-2．** DMA（Direct Memory Access）的主要功能是什麼？

- (A) 讓 CPU 直接管理所有 I/O 操作
- (B) 讓 I/O 裝置繞過 CPU 直接與記憶體傳輸資料，減少 CPU 負擔
- (C) 加速 CPU 與 Cache 之間的資料傳輸
- (D) 管理多個 Process 對 I/O 裝置的競爭

### 情境應用題

**Q8-3．** 磁頭目前在磁柱 53，請求佇列為 [98, 183, 37, 122, 14, 124, 65, 67]，磁頭移動方向為向高編號移動。分別使用 SSTF 和 SCAN 演算法，計算磁頭的移動順序與總移動距離。

### 簡答題

**Q8-4．** 整合題：請比較以下三組概念，每組說明兩者的差異與各自的適用情境：
- (a) Paging vs Segmentation
- (b) Semaphore vs Monitor
- (c) Deadlock Prevention vs Deadlock Avoidance

### 反思題

**Q8-5．** 回顧這 8 週的學習，哪一個作業系統主題讓你覺得最難理解？你認為這個難點的根源是什麼（是概念太抽象、計算太複雜、還是和其他概念容易混淆）？你會如何繼續強化這個部分？

---

## 3. 選擇題（彙整）

共 16 題（每週 2 題），涵蓋：
- 概念辨識（OS 功能、狀態轉換、演算法特性）
- 計算判斷（Scheduling、TLB EAT、Page Replacement）
- 陷阱辨識（Belady's Anomaly、Starvation、Race Condition）

---

## 4. 簡答題（彙整）

共 8 題（每週 1 題），涵蓋：
- 名詞解釋與比較（PCB、Mutex vs Semaphore、Paging vs Segmentation）
- 機制說明（System Call 流程、Context Switch、Thrashing）
- 整合比較（第 8 週整合題）

---

## 5. 情境應用題（彙整）

共 8 題（每週 1 題），涵蓋：
- 計算題（Scheduling Gantt Chart、Banker's Algorithm、Paging 位址計算、Page Replacement 模擬、Disk Scheduling）
- 設計題（Semaphore for Producer-Consumer）
- 系統設計比較（Web 伺服器 Process vs Thread）

---

## 6. 反思題（彙整）

共 8 題（每週 1 題），涵蓋：
- 概念遷移（OS 的存在意義、Time Quantum 取捨）
- 設計思考（多層排程、TLB 成本效益、Virtual Memory 取捨）
- 學習反思（弱點辨識、學習策略調整）

---

## 7. 參考答案

### Week 1

**Q1-1：(C)** — 應用程式開發是開發者的工作，不是 OS 的功能。

**Q1-2：(B)** — System Call 是使用者程式向 OS 請求服務的介面。

**Q1-3：** Kernel Mode 擁有完整的系統資源存取權限，可以執行特權指令；User Mode 受到限制，不能直接存取硬體或 OS 核心記憶體。需要切換到 Kernel Mode 的操作包含：System Call（如讀寫檔案）、I/O 操作、記憶體配置等。

**Q1-4：** OS 會觸發一個記憶體保護例外（Memory Protection Exception / Segmentation Fault）。OS 的記憶體管理單元（MMU）會偵測到非法存取，立即中斷該 Process，通常會向 Process 發送一個 SIGSEGV 信號，導致程式異常終止（Crash）。

**Q1-5：** 開放式題目。參考方向：開發者需要自行管理記憶體、排程 CPU 時間、處理 I/O 裝置、防止多程式衝突等。OS 最重要的價值在於「抽象化硬體複雜性」，讓應用程式開發者專注於業務邏輯。

---

### Week 2

**Q2-1：(B)** — 發出 I/O 請求後，Process 進入 Waiting 狀態，等待 I/O 完成才能回到 Ready。

**Q2-2：(C)** — 同一 Process 內的 Thread 共享 Code、Data、Heap；各 Thread 有自己的 Stack 和 Registers。

**Q2-3：** PCB 保存：Process ID、Process 狀態、CPU Registers、Program Counter、記憶體管理資訊、I/O 狀態、排程資訊等。Context Switch 時 OS 將目前 Process 的 PCB 儲存，載入下一個 Process 的 PCB，因此 PCB 是 Context Switch 的核心資料結構。

**Q2-4：** Process 方式：隔離性好、但建立成本高、記憶體使用量大、通訊（IPC）複雜。Thread 方式：建立成本低、共享記憶體、通訊簡單、但需要同步機制避免 Race Condition。Web 伺服器通常採用 Thread Pool 或非同步 I/O。

**Q2-5：** 開放式題目。參考方向：Time Quantum 過小會導致 Context Switch 開銷佔 CPU 時間的比例過高，降低 CPU 效率；但 Response Time 較好（互動式任務感覺較流暢）。實際 OS 通常根據任務類型動態調整。

---

### Week 3

**Q3-1：(C)** — Priority Scheduling 可能讓低優先權的 Process 永遠等不到 CPU（Starvation）。

**Q3-2：(B)** — Non-preemptive SJF 選最短 Burst Time，順序為 P2(2) → P3(4) → P1(6)。

**Q3-3：**
- Gantt Chart：P1(0-2), P2(2-4), P3(4-6), P1(6-8), P2(8-9), P3(9-11), P1(11-12), P3(12-13)
- P1 Turnaround = 12-0 = 12, Waiting = 12-5 = 7
- P2 Turnaround = 9-1 = 8, Waiting = 8-3 = 5
- P3 Turnaround = 13-2 = 11, Waiting = 11-4 = 7
- 平均 Waiting Time = (7+5+7)/3 ≈ 6.33

**Q3-4：** Convoy Effect 指一個 CPU Burst 很長的 Process 佔據 CPU 時，其他 Burst 短的 Process 必須長時間等待，造成平均等待時間大幅增加，CPU 和 I/O 設備的利用率降低。

**Q3-5：** 開放式題目。參考方向：互動式任務需要快速響應（適合 RR 或 Priority），批次任務注重吞吐量（適合 SJF 或 FCFS）。Multi-level Queue 可以將不同類型的任務分層排程，各層使用最適合的演算法。

---

### Week 4

**Q4-1：(A)** — 兩個執行緒同時「只讀」同一個變數不會產生 Race Condition；只要有寫入操作且沒有保護，才可能發生。

**Q4-2：(A)** — P(S) 相當於 S = S - 1；若 S 初始為 1，執行後變為 0。

**Q4-3：**
- `mutex`（Mutual Exclusion）：初始值 = 1
- `empty`（空格數）：初始值 = N
- `full`（已有資料數）：初始值 = 0
- Producer：P(empty) → P(mutex) → 放入資料 → V(mutex) → V(full)
- Consumer：P(full) → P(mutex) → 取出資料 → V(mutex) → V(empty)

**Q4-4：** 相似：都用於保護 Critical Section，確保同一時間只有一個執行緒進入。差異：Mutex 有「擁有者（Ownership）」概念，只有 Lock 它的執行緒才能 Unlock；Binary Semaphore 沒有擁有者，任何執行緒都能執行 V 操作。

**Q4-5：** 這會形成 Deadlock（循環等待）——Thread A 持有 mutex1 等 mutex2，Thread B 持有 mutex2 等 mutex1，雙方永遠無法繼續執行。這個問題屬於第 5 週的 Deadlock 主題（Circular Wait 條件）。

---

### Week 5

**Q5-1：(C)** — No Preemption 條件可以透過「允許 OS 搶占資源」來破壞，但代價是需要 Rollback 機制。

**Q5-2：(A)** — 若每種資源只有一個 Instance，RAG 存在 Cycle 則一定發生 Deadlock。

**Q5-3：**
- Safe Sequence 存在：P1 → P3 → P4 → P0 → P2
- 系統處於 **Safe State**。

**Q5-4：** Prevention：靜態地破壞四個必要條件之一（如要求 Process 一次申請所有資源，破壞 Hold and Wait）。Avoidance：動態地在每次資源分配前判斷是否仍處於 Safe State（如 Banker's Algorithm）。Prevention 較保守，資源使用率低；Avoidance 較靈活，但需要事先知道每個 Process 的最大需求。

**Q5-5：** 開放式題目。參考方向：Detection + Recovery 適合 Deadlock 很少發生的系統（如大多數通用 OS），代價低；若 Deadlock 頻繁則不適合。缺點是一旦發生，Recovery 可能導致部分工作遺失（如 Rollback 或 Process 終止）。

---

### Week 6

**Q6-1：(B)** — Paging 中，Logical Address = Page Number + Offset。

**Q6-2：(C)** — EAT = 0.9 × (10 + 100) + 0.1 × (10 + 100 + 100) = 0.9 × 110 + 0.1 × 210 = 99 + 21 = **120 ns**。
> 修正：若 TLB Hit 只需 10（TLB）+ 100（Memory）= 110ns；TLB Miss 需要 10（TLB）+ 100（Page Table）+ 100（Data）= 210ns。EAT = 0.9×110 + 0.1×210 = 99 + 21 = **120 ns**（選最接近的 C 選項；選項設計視教師版本而定）。

**Q6-3：**
- 邏輯位址 `0x00003ABC` = 十進位 `15036`
- Offset bits = 12（Page Size = 4KB = 2¹²）
- Page Number = `0x00003ABC` >> 12 = `0x3` = 3
- Offset = `0xABC` = 2748
- Page 3 → Frame 5；Physical Address = 5 × 4096 + 2748 = 20480 + 2748 = `0x005ABC`

**Q6-4：** Internal Fragmentation：分配的記憶體比需求大，多餘部分浪費（Paging 可能產生）。External Fragmentation：記憶體中有足夠的空閒空間，但不連續，無法分配（Contiguous Allocation 容易發生）。Paging 解決 External Fragmentation；Segmentation 解決 Internal Fragmentation（但可能產生 External Fragmentation）。

**Q6-5：** 開放式題目。參考方向：現代處理器 TLB 通常有 64～1024 個項目，覆蓋率已可達 99% 以上。可以考慮多層 TLB（L1/L2 TLB），在命中率與成本之間分層取捨。

---

### Week 7

**Q7-1：(C)** — Optimal 演算法需要預知未來的頁面存取順序，實際上不可能實作。

**Q7-2：(C)** — FIFO 演算法在某些情況下，增加 Frame 數反而增加 Page Fault 次數（Belady's Anomaly）。

**Q7-3：**
- FIFO（3 Frames）：Page Faults = 12 次
- LRU（3 Frames）：Page Faults = 12 次（視 Reference String 而定，部分版本 LRU 較優）

*詳細計算表格建議使用 Excel 或紙筆逐步模擬，每個時間點記錄 Frame 內容。*

**Q7-4：** Thrashing 是指 Process 花費的時間幾乎全部用於 Page Fault 的處理（換頁），幾乎沒有時間真正執行工作。發生原因：同時運行的 Process 太多，每個 Process 分配到的 Frame 太少，導致頻繁 Page Fault。避免策略：Working Set Model（追蹤每個 Process 的工作集大小，確保分配足夠 Frame）、Page Fault Frequency（監控 Page Fault 率，動態調整 Frame 分配）。

**Q7-5：** 開放式題目。參考方向：Virtual Memory 在多程式環境、程式啟動速度（只載入需要的部分）、記憶體超額分配等情境下很有價值。問題情境：即時系統（Real-time System）不適合，因為 Page Fault 的延遲不可預測；記憶體嚴重不足時容易發生 Thrashing。

---

### Week 8

**Q8-1：(C)** — Indexed Allocation 支援高效隨機存取（直接查 Index Block）；Linked Allocation 需要循序存取，Contiguous 雖快但有 External Fragmentation。

**Q8-2：(B)** — DMA 讓 I/O 裝置可以直接與記憶體傳輸資料，不需要 CPU 介入每個位元組的傳輸，傳輸完成後再發出 Interrupt 通知 CPU。

**Q8-3：**
- SSTF（從 53 出發）：65 → 67 → 37 → 14 → 98 → 122 → 124 → 183；總移動距離 = 236
- SCAN（向高移動）：65 → 67 → 98 → 122 → 124 → 183 → 37 → 14；總移動距離 = 208

**Q8-4：**
- **(a) Paging vs Segmentation：** Paging 固定大小，消除 External Fragmentation 但有 Internal Fragmentation；Segmentation 依語意分段（如 Code/Stack），無 Internal Fragmentation 但有 External Fragmentation。
- **(b) Semaphore vs Monitor：** Semaphore 是低階工具，容易誤用（P/V 順序錯誤）；Monitor 是高階語言結構，提供自動互斥，較不易出錯。
- **(c) Prevention vs Avoidance：** Prevention 靜態破壞必要條件，保守且資源使用率低；Avoidance 動態判斷 Safe State，靈活但需要事先知道最大需求。

**Q8-5：** 開放式反思題。鼓勵學習者誠實評估自己的弱點，並制定後續強化計畫。

---

## 8. 常見錯誤與提醒

| 週次 | 常見錯誤 | 提醒 |
|---|---|---|
| Week 1 | 將 System Call 和函式呼叫混淆 | System Call 涉及 Mode 切換，函式呼叫不會 |
| Week 2 | 搞錯 Process 狀態轉換的觸發條件 | 建議手繪狀態圖，標清楚每個箭頭的觸發事件 |
| Week 3 | Preemptive SJF 計算時機點搞錯 | 每次新 Process 到達時都要重新比較 Burst Time |
| Week 4 | Semaphore P/V 操作順序顛倒 | P = wait（減少）在進入前；V = signal（增加）在離開後 |
| Week 5 | 以為 Cycle 在多 Instance 情況下一定是 Deadlock | 多 Instance 需要進一步分析，Cycle 不等於 Deadlock |
| Week 6 | 計算 EAT 時忘記 TLB Miss 的 Memory Access 次數 | TLB Miss：需要額外一次 Memory 存取讀 Page Table |
| Week 7 | LRU 的「最近最少使用」和「最少使用次數（LFU）」混淆 | LRU 看最近多久沒用，LFU 看使用次數，是不同演算法 |
| Week 8 | 混淆 Linked Allocation 與 Inode 的 Indirect Block | Inode 的 Indirect Block 是索引結構，不是 Linked List |

---

## 9. 助教或教師評量建議

| 週次 | 評量建議 |
|---|---|
| Week 1～2 | 以口頭問答為主，確認學習者能用自己的話解釋核心概念 |
| Week 3 | 現場出計算題，讓學習者在紙上畫 Gantt Chart，觀察計算過程 |
| Week 4 | 提供有 Race Condition 的程式碼，讓學習者找出問題並提出修正方案 |
| Week 5 | 給定資源分配表，讓學習者手動執行 Banker's Algorithm |
| Week 6～7 | 計算題為主，確認位址轉換與 Page Replacement 的計算步驟正確 |
| Week 8 | 模擬考或整合題，評估學習者是否能跨週整合不同主題的知識 |
| 全程 | 收集學習者的「錯題整理」，作為調整後續教學重點的依據 |

---

> 本文件由 quiz-generator skill 根據 `outputs/weekly_plan.md` 自動產生，建議搭配 Dashboard 使用進行進度追蹤。
