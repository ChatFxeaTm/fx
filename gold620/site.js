const locales = {"skip":["Skip to content","跳至正文"],"brand":["HUIYING QUANT","匯鹰·量化"],"navLabel":["Section navigation","章节导航"],"langLabel":["Page language","页面语言"],"menu":["Contents","目录"],"top":["Back to top","返回顶部"],"title":["HUIYING GOLD V6.20 | Official HUIYING QUANT Website","HUIYING GOLD V6.20｜匯鹰·量化官方网站"],"description":["The official HUIYING QUANT product page for HUIYING GOLD V6.20, our MT4 gold strategy. Explore its directional layering, exit management and trading risks.","匯鹰·量化官方发布的 HUIYING GOLD V6.20 黄金策略。了解顺向分层、退出管理、账户风控与交易风险。"],"eyebrow":["OFFICIAL HUIYING QUANT PRODUCT PAGE","匯鹰·量化官方产品页"],"heroLine":["Directional exposure. Disciplined exits.","顺向构建仓位，分层管理退出。"],"heroLead":["We developed V6.20 as an MT4 gold strategy that builds positions in the direction of price continuation and keeps working on an exit until the target orders are confirmed clear.","HUIYING GOLD V6.20 是匯鹰·量化开发的 MT4 黄金策略。沿价格延伸方向分层构建仓位，退出任务持续到目标订单核实清零。"],"cta":["Explore the architecture","查看策略架构"],"heroNote":["Developed by HUIYING QUANT · MetaTrader 4","匯鹰·量化开发 · MetaTrader 4"],"visualNote":["Accelerated simulation. No live quotes, trades or performance data.","加速模拟回放，非真实行情、成交或收益数据。"],"abstract":["Conceptual diagram · no market or performance data","原理示意 · 无真实行情或业绩数据"],"nav1":["Overview","概述"],"nav2":["Market","市场识别"],"nav3":["Sizing","仓位架构"],"nav4":["Positions","持仓管理"],"nav5":["Risk","风险体系"],"nav6":["Execution","执行引擎"],"nav7":["Panel","控制面板"],"nav8":["Specs","技术规格"],"nav9":["Disclosure","风险披露"],"ovTitle":["A system built around the order lifecycle.","围绕订单生命周期构建。"],"ovLead":["V6.20 combines directional entry, layered exposure and independent exit handling in a single MT4 Expert Advisor. Its design spans trend-following conditions and a separate neutral-state entry path.","V6.20 在单文件 MT4 EA 内整合方向判断、分层建仓与独立退出处理。它既处理趋势条件，也有独立的无明确趋势首单路径。"],"ov1t":["Market state","行情状态"],"ov1":["EMA alignment classifies direction, RSI shapes the market-entry decision, and volatility changes the room available for layering.","EMA 排列识别方向，RSI 参与市价入场，波动状态影响分层空间。"],"ov2t":["Exposure build","仓位构建"],"ov2":["Continuation orders are placed beyond the side’s existing entry extreme. The distance rule and the lot-sizing rule work independently.","追加单挂在该侧已有开仓价的极值之外。加仓距离与手数由独立规则决定。"],"ov3t":["Exit supervision","退出监控"],"ov3":["A close or cancellation task persists until the target order set is verified clear. Cash reconciliation gates the use of account equity.","平仓或撤单任务持续到目标订单核实清零。账户净值须先通过账务核对。"],"badges":["Trading risk warning","交易风险提醒"],"staticOnly":["Leveraged gold trading can result in substantial loss. Layered positions can amplify drawdowns, and stops or exit thresholds cannot guarantee the final loss amount.","黄金杠杆交易可能造成重大亏损。分层加仓会放大回撤，止损或退出阈值无法保证最终亏损金额。"],"marketTitle":["Read direction, then read the conditions.","先识别方向，再判断入场条件。"],"marketLead":["EMA, RSI and ATR act at different points in the engine. The current candle participates in the calculations, so the state can change before a bar closes.","EMA、RSI 与 ATR 分别参与不同环节。计算包含当前未收线 K 线，判断结果可能在收线前改变。"],"emaT":["EMA · direction","EMA · 趋势方向"],"ema":["On the configured trend timeframe, all inspected fast EMA values must be above the slow EMA for UP, or below it for DOWN. The scan starts at shift 0. Mixed or equal comparisons resolve to NONE. V6.20 defaults to H1, EMA 50/200 and three observations.","在设定的趋势周期中，所检查的快 EMA 全部高于慢 EMA，才判为上升，全部低于才判为下降。扫描从第 0 根开始，排列混合或持平时进入 NONE。V6.20 默认 H1、EMA 50/200、检查三根。"],"rsiT":["RSI · market entry","RSI · 市价首单"],"rsi":["With RSI confirmation enabled, an UP-state market entry is vetoed above RSI 75 and a DOWN-state entry below RSI 25. In NONE, if allowed, the first direction comes from the configured RSI bands. Between those bands, M15 close must align with both its SMA20 and the close three bars back. Otherwise the regular attempt waits.","开启 RSI 确认时，上升状态下 RSI 高于 75 会拦截市价多单，下降状态下低于 25 会拦截市价空单。允许 NONE 首单时，方向先看设定的 RSI 阈值。处在中间区间时，M15 当前收盘价须同时高于 SMA20 和前三根收盘价，或同时低于两者，否则常规首单等待。"],"atrT":["ATR · volatility","ATR · 波动率"],"atr":["Low ATR, or a narrow Bollinger Band width when its filter is enabled, flags choppy conditions and reduces the side layer cap. When adaptive spacing is enabled, ATR can widen pending-order distances. The optional ATR stop mode computes both SL and TP at order placement or pending modification.","ATR 偏低，或启用布林带过滤后带宽过窄，会标记低波动并压低单侧层数上限。启用自适应距离时，ATR 可以放宽挂单距离。可选的 ATR 止损模式同时计算 SL 与 TP，用于新订单或修改挂单。"],"marketGate":["Entry eligibility","入场许可"],"marketGateP":["Direction · volatility · order state","方向 · 波动 · 订单状态"],"firstT":["Three routes to the first fill","三条首单路径"],"f1t":["Market","市价首单"],"f1":["The normal market route requires a flat managed book, including pending orders, and passes direction, frequency, capacity and execution checks. In NONE, its size is scaled. A scaled non-risk lot can be floored back to the broker minimum, so the intended reduction may disappear.","常规市价首单要求本 EA 持仓与挂单均清空，并通过方向、频率、容量及执行检查。NONE 状态下尝试缩量，非风险比例模式若缩到券商最小手数以下，会回到最小手数，缩量可能无法体现。"],"f2t":["Pending","挂单首单"],"f2":["A side with no position can stage a stop or limit order under the side-permission rules. The pending path does not call the RSI-based market-entry direction function. In dual mode, both sides can become eligible across cycles. AUTO resolves to the same stop-order path as STOP.","某侧尚无持仓时，可以按侧向许可放置突破挂单或限价单。该路径不调用市价首单的 RSI 定向函数。双向模式下，两侧可在不同执行轮次取得挂单资格。AUTO 与 STOP 走同一突破挂单路径。"],"f3t":["Daily fallback","日内补充尝试"],"f3":["After the configured server hour, a flat book with no managed fill that day can attempt a minimum-lot market order even in pending mode. A clear EMA state sets direction without the normal RSI veto. In NONE, RSI below 45 points long, above 55 points short, and the middle band uses the M15 close versus SMA20. This attempt uses fixed stop distances and remains subject to the entry, capacity and applicable per-order risk checks.","到设定的服务器小时后，若本 EA 当日尚无成交且订单池为空，可尝试最小手数市价首单，挂单模式也适用。明确趋势直接定向，不走常规 RSI 拦截。NONE 状态下，RSI 低于 45 判多，高于 55 判空，中间区间用 M15 当前收盘价与 SMA20 的关系定向。该分支使用固定止损止盈距离，仍受开仓闸门、容量及适用的单笔预算限制。"],"sizeTitle":["Add beyond the entry extreme.","只在该侧开仓价极值之外追加。"],"sizeLead":["For an occupied long side, the next buy-stop is above its highest entry. For an occupied short side, the next sell-stop is below its lowest entry. A level that has already been crossed or lies too close to the quote does not trigger a market chase.","已有多单时，后续买入突破挂单设在最高多单开仓价之上。已有空单时，后续卖出突破挂单设在最低空单开仓价之下。目标位被越过或距离当前报价过近时，程序不会改成市价追单。"],"longView":["Long example","多头示意"],"shortView":["Short example","空头示意"],"layer1":["Existing entry","已有开仓"],"layer2":["Next layer","后续层"],"layer3":["Continuation level","顺向触发位"],"axisP":["Relative price","相对价格"],"axisS":["Sequence","先后顺序"],"size1t":["Distance scales with volatility","距离随波动扩大"],"size1":["Adaptive add-on spacing uses the larger of configured spacing and 0.8 × ATR. An initial pending order uses the greater of its base distance and broker clearance, including an extra 20 raw Points in that distance check, then can widen to at least one ATR. Stop and freeze rules still apply.","启用自适应时，追加间距取设定间距与 0.8 倍 ATR 的较大值。首笔挂单先比较设定距离与券商止损距离加 20 个原始 Point，随后还可扩大到至少 1 倍 ATR。报价限制与冻结距离仍适用。"],"size2t":["Sizing has four distinct paths","手数有四条计算路径"],"size2":["The custom 20-slot schedule takes precedence. Otherwise the engine uses equity-based risk sizing when enabled, then fixed size or geometric sizing by layer. It floors volume to the broker lot step and applies total reserved capacity. In risk mode, the budget is per order and uses stop distance and tick value.","优先用 20 档自定义手数。关闭自定义后，若启用风险比例就按已核对净值计算，否则在固定手数与按层倍增之间选择。实际手数向下对齐券商步长，同时受预留总手数限制。风险比例按单笔计算，使用止损距离和跳动价值。"],"size3t":["Continuation changes where risk grows","顺向加仓改变风险累积的位置"],"size3":["An adverse move does not trigger classic loss-recovery averaging. Exposure can still build into a mature move, and earlier entries need not show a net profit when another layer is staged. A reversal can open losses across several layers at once.","价格朝不利方向走时，不会因此触发传统逆势摊平。仓位仍可能在趋势后段越积越多，部署追加单时，既有仓位也未必净盈利。行情反转可让多层仓位同时承压。"],"posTitle":["Two sides. One managed book.","多空两侧，统一管理。"],"posLead":["Trend-only mode filters the side against a clear EMA direction when the trend filter is enabled. Dual mode relaxes that side restriction. Both modes manage opposing positions when present. Emergency hedge opening is outside their scope.","开启趋势过滤时，顺势模式会禁止与明确 EMA 方向相反的一侧。双向模式放宽该限制。两种模式都能管理已有的反向仓位，紧急开反向锁仓不属于这两种模式的功能。"],"pos1t":["Recognize a lock","识别锁仓状态"],"pos1":["Both sides must meet the minimum position count and the absolute long–short lot difference must be within tolerance. An optional chart-timeframe range test can impose another condition. With add-on suppression enabled, a detected lock causes pending orders to be cancelled when possible.","多空两侧都须达到最低持仓笔数，净手数绝对值还须落在容差内。可选的图表周期高低区间检查会增加一层条件。启用锁仓停加仓时，识别到锁仓后会尝试撤销相关挂单。"],"pos2t":["Rank the candidates","筛选退出候选"],"pos2":["Automatic selection starts after the minimum lock duration. Combined floating P&L includes swap and commission. A qualifying basket profit or a timeout within the permitted small-loss limit can give the highest-P&L pair priority. Next, the imbalance branch can close a profitable ticket on the larger side. The standard path uses FIFO, best combined P&L, or nearest lot size, then checks the profit target or permitted small loss. In best-P&L mode the standard small-loss path waits twice the minimum duration. The manual control selects the highest-P&L pair without the automatic duration or profit gate.","自动筛选须达到最低锁仓时长，配对浮盈亏包含库存费和佣金。组合净盈达到条件，或超时且最优配对仍在允许的小亏限额内，可以优先退出合计盈亏最高的一对。接着，失衡分支可先平较重一侧的一张盈利票。普通路径按先进先出、合计盈亏最高或手数最接近筛选，再检查盈利目标或小亏许可。最大盈利优先模式的常规小亏路径须等待两倍最低锁仓时长。手动配对选择合计盈亏最高的一对，不受自动时长和盈利闸门限制。"],"pos3t":["Close and verify each ticket","逐票平仓并核实"],"pos3":["The engine records the pair, clears pending orders and closes the selected tickets sequentially at full ticket size. It counts a completed pair only after both tickets are confirmed closed. The two legs can close at different prices or times, leaving temporary net exposure and transaction costs.","系统记录配对任务，先撤挂单，再按每张票的全部手数顺序平仓。双票均核实关闭后才计一次完整解锁。两腿成交时间和价格可能不同，期间仍有净敞口和交易成本。"],"lockA":["Recognized book","已识别订单组"],"lockB":["Eligible tickets","符合条件的订单"],"lockC":["Sequential exit","顺序退出"],"riskTitle":["Risk checks run before new exposure.","先处理风险，再考虑新增敞口。"],"riskLead":["The engine refreshes orders and account history before applying the risk hierarchy below. Previously queued risk exits take precedence over pair tasks and entry. Per-order server stops operate separately from this terminal sequence.","引擎先刷新订单与账户历史，再按下列顺序判断风险。已入队的风控退出优先于配对任务和开仓。单笔服务器止损止盈独立于终端的这套执行顺序。"],"rk1t":["Account equity high-water mark","账户净值高水位"],"rk1":["The engine compares validated account equity with the persistent peak. Drawdown is the positive percentage decline from that peak. A breach queues liquidation of managed positions and pending orders, then latches a pause. Other activity can move account equity, while orders outside the managed symbol and Magic scope remain beyond the EA’s control.","引擎将已核对的账户净值与持久化峰值比较，以相对峰值的正向跌幅计算回撤。达到阈值会排入退出任务、撤销挂单并锁存暂停。其他交易也会影响账户净值，但不属于该品种和魔术码的订单不在本 EA 退出范围内。"],"rk2t":["EA basket","本 EA 组合"],"rk2":["Managed net floating loss is compared with an account-balance percentage before managed floating profit is compared with its money target. Either basket trigger queues a managed-book exit and latches the pause. A separate loss threshold blocks new exposure and attempts pending cancellation, without itself issuing liquidation.","先判断本 EA 净浮亏是否达到余额比例阈值，再判断净浮盈是否达到金额目标。任一组合条件触发，都会安排本 EA 组合退出并锁存暂停。另有一条浮亏阈值仅拦截新增敞口并尝试撤挂单，本身不发起平仓。"],"rk3t":["Long and short sleeves","单侧仓位"],"rk3":["Each side has separate money-based loss and profit checks over its own floating P&L, including swap and commission. The selected side’s positions and pending orders are targeted. A configured cooldown can delay re-entry after a loss exit.","多空各自基于含库存费和佣金的浮盈亏检查金额止损、止盈。命中的一侧会进入平仓与撤单任务。配置冷却时间后，单侧止损可以延迟新开仓。"],"rk4t":["Individual order","单笔订单"],"rk4":["An order may carry fixed-distance or ATR-derived SL and TP. The engine rounds those levels to the tick grid and checks minimum stop distance before submission. The ATR mode is an order-level distance calculation and does not continuously trail live positions.","订单可携带固定距离或由 ATR 计算的 SL 和 TP。提交前按最小跳价格网格对齐，并核对服务器最小止损距离。ATR 模式只计算订单距离，不持续跟踪已成交仓位的止损。"],"riskCashT":["What happens while cash is being reconciled?","账务待核对时，风控怎么处理？"],"riskCash":["New exposure and the peak update/drawdown check are suspended. Existing exit tasks and amount-based basket and side protection still run when execution is available. A risk trigger starts an exit process. Fill price and timing depend on execution conditions.","暂停新增敞口、高水位更新及峰值回撤判断。已有退出任务和组合、单侧金额保护仍可在执行环境允许时运行。风控触发只会启动退出流程，实际成交价与时间由执行条件决定。"],"execTitle":["Built to reconcile uncertain execution.","交易结果不明时，先对账。"],"execLead":["Requests, recovery and account cash adjustments have separate checks. The terminal must remain available for the EA to keep processing them.","下单请求、状态恢复与资金变动各有核对路径，EA 依赖终端持续运行。"],"e1t":["Order scope and event order","订单范围与事件分工"],"e1":["Symbol and Magic identify managed orders. Terminal state keys also include the account and a server/symbol hash. A terminal-local lease and an in-process guard serialize engine activity. Ticks can initiate orders. The one-second timer maintains risk, existing exit work and pending guards, and can process pair exits, but does not initiate new entry orders.","按品种与魔术码识别订单；终端状态键还纳入账户及服务器和品种的哈希。同终端租约与程序内互斥限制重复执行。Tick 可发起新订单。秒级定时器维护风控、退出任务和挂单守卫，也可处理配对退出，但不发起新开仓单。"],"e2t":["Send intent and duplicate suppression","下单意图与防重复"],"e2":["Before sending, the engine saves and flushes a unique request intent and adds its identifier to the order comment. It rechecks current orders, fills, margin, frequency and capacity, and attempts at most one new send per engine cycle. Timeout, missing result and connection ambiguity trigger live/history reconciliation by ticket or request marker. Unresolved intent blocks new entries and never automatically resends. Broker-modified comments or incomplete history can require manual verification.","发送前先保存并落盘带唯一标识的下单意图，并给订单注释加请求标识。复核订单、成交、保证金、频率和容量，每轮最多尝试发送一次。超时、结果不明或掉线时，通过票号或请求标识核对当前订单池与历史。未决请求会拦截新仓，不自动重发。注释被券商改写或历史不全时，可能需要人工核对。"],"e3t":["Persistent exits and retry","持续退出与重试"],"e3":["A queued exit normally cancels pending orders first, then closes positions in batches. A failed cancellation can put market positions first on a later pass. Retry uses later timer/tick cycles after backoff. The task remains active until the target book is confirmed empty and related unresolved sends are cleared. A latched risk state also picks up late-arriving managed orders.","退出任务通常先撤挂单，再分批平仓；撤单失败后，后续轮次可优先处理已成交仓位。失败后按退避间隔在后续 Tick 或定时轮次继续。只有核实目标订单清零且相关未决请求已处理，任务才会解除。风控锁存还会处理后来出现的受管订单。"],"e4t":["Cash and credit reconciliation","出入金与信用核对"],"e4":["Account-wide visible history is separated into closed-trade P&L, balance adjustments and credit adjustments. A checkpoint stores a time/ticket cursor, record count, fingerprints, totals and account values. New history must reproduce the checked prefix, explain the balance change with trade P&L plus cash adjustments, and separately explain credit changes. A verified cash or credit change shifts the peak, floored at current equity. Closed-trade P&L is treated as trading activity.","账户可见历史分为已平仓净盈亏、余额调整与信用调整。检查点记录时间和票号游标、笔数、指纹、累计金额及账户数值。新历史须能复现已核对的前缀，用已平仓净盈亏加余额调整解释余额变化，并单独对上信用变化。核实后的余额或信用调整会校正峰值，校正后至少等于当前净值。已平仓盈亏作交易盈亏处理。"],"e5t":["Restart and controlled recovery","重启与受控恢复"],"e5":["Terminal global variables retain the peak, pause and risk latch, scoped exit tasks, pair tickets, daily and per-bar fill state, cooldown and outstanding send intent. Cash checkpoints use a dirty marker around writes to detect interrupted saves. Restart restores recorded state and rescans orders and history. A deliberate risk-cycle reset requires a clear managed book, cleared intent and a second confirmation. Strategy Tester state stays in memory.","终端全局变量保存峰值、暂停和风险锁存、退出任务、配对票号、日内及单根 K 线成交状态、冷却和未决请求。资金检查点用写入标记识别中断。重启会恢复已记录状态，再扫描订单和历史。主动重设风险周期要求订单清空、未决请求解除，并进行二次确认。测试器使用本次运行的内存状态。"],"e6t":["Frequency and server constraints","频率与服务器约束"],"e6":["Frequency is per side and counted on the attached chart timeframe from live and visible historical fills. Pending volume reserves capacity. The regular maintenance path tracks one pending ticket per side even if a higher cap is configured. Server-side pending orders may still fill before cancellation, during fast markets or while the EA is disconnected.","限频按侧统计，K 线周期取挂载图表，计数来源是当前订单与可见历史的成交。挂单占用容量。即使每侧允许的挂单上限设得更高，常规维护也只跟踪每侧一张挂单。行情过快或终端掉线时，服务器挂单仍可能在撤销前成交。"],"flowA":["Persist intent","落盘意图"],"flowB":["Send once","单次发送"],"flowC":["Verify result","核对结果"],"flowD":["Reconcile on uncertainty","不明则继续核对"],"panelTitle":["See what the EA is doing.","一眼看清 EA 在做什么。"],"panelLead":["Account metrics, strategy positions and execution status are grouped by purpose. Explore three simulated states in the panel below.","账户指标、策略持仓和执行状态分区展示。下方可切换三种模拟状态，查看面板会如何呈现。"],"panelLead2":["Controls cover full exit with pause, side exits, best-pair exit, pause and start/resume. Resume has separate confirmations for unresolved sends or a new risk cycle where applicable. This illustration shows the display and controls only.","按钮包括全平并暂停、分侧平仓、最佳配对退出、暂停以及启动／恢复。需要解除未决请求或重设风险周期时，恢复功能有相应二次确认。示意面板只展示字段和控件。"],"panelCap":["Simulated interface and sample data. The control row is a visual reference.","界面功能演示，数字均为示例。底部交易控件仅作样式展示。"],"account":["Account","账户"],"balance":["Balance","余额"],"equity":["Equity","净值"],"floating":["Floating P&L","浮动盈亏"],"book":["Managed positions","本 EA 持仓"],"buy":["Long","多仓"],"sell":["Short","空仓"],"lock":["Lock status","锁仓状态"],"duration":["Lock duration","锁仓时长"],"best":["Best pair","最优配对"],"unlocks":["Pairs closed","解锁次数"],"marketState":["Trend / spread","趋势／点差"],"filled":["Filled today","当日成交"],"peak":["Peak drawdown","峰值回撤"],"reason":["Execution status","执行状态"],"closeAll":["Close all","全平"],"closeB":["Close longs","平多"],"closeS":["Close shorts","平空"],"unlock":["Exit pair","配对退出"],"pause":["Pause","暂停"],"resume":["Resume","恢复"],"togglePanel":["Collapse or expand illustration","折叠或展开示意面板"],"specTitle":["Technical specifications.","技术规格。"],"specLead":["V6.20 runs on MetaTrader 4. The specifications below cover its operating environment, order scope and execution constraints.","V6.20 运行于 MetaTrader 4。以下为平台环境、订单管理范围和执行条件。"],"spec1t":["Platform and architecture","平台与架构"],"spec1":["MetaTrader 4 · single-file MQL4 EA · chart symbol · tick and timer events · terminal-local persistent state.","MetaTrader 4 · 单文件 MQL4 EA · 使用图表品种 · Tick 与定时事件 · 终端本地持久化。"],"spec2t":["Distance and quote precision","距离单位与报价精度"],"spec2":["The default distance unit is the broker’s raw Point. An optional gold-price unit fixes distance at 0.01 per input point, which keeps distance comparable between two- and three-decimal gold quotes. Prices round to the trade tick size when available. Execution slippage arguments and the panel spread readout remain in raw broker Points.","默认距离单位为券商原始 Point。可选黄金单位把每输入点固定为 0.01 价格距离，使黄金两位和三位报价的距离可保持一致。委托价格按可用的交易跳价对齐。交易滑点参数及面板点差仍用原始 Point。"],"spec3t":["Currency and account scope","币种与账户范围"],"spec3":["Money thresholds use the account currency. The equity trigger measures the entire account. Liquidation scope is the managed symbol and Magic.","所有金额阈值使用账户币种。峰值回撤取整账户净值。退出范围限于受管品种及魔术码。"],"spec4t":["Mode and order behavior","交易模式与挂单机制"],"spec4":["AUTO uses STOP logic. The pending-per-side input caps capacity, while regular maintenance manages one tracked ticket per side. Dual mode grants side permission without a dedicated lock-entry workflow. A daily fallback is an eligible attempt and carries no fill guarantee.","AUTO 复用 STOP 逻辑。单侧挂单数参数用于容量限制，常规维护每侧只跟踪一张。双向模式放宽侧向限制，没有专门开仓锁仓的流程。日内补充机制仅在符合条件时尝试，并不保证成交。"],"spec5t":["Broker and terminal conditions","券商与终端运行条件"],"spec5":["Stop and freeze levels, quote specifications, order notes and settlement records vary by broker. Restart and connection recovery depend on the terminal state and the completeness of visible account history. Broker-specific behavior requires terminal testing.","止损距离、冻结距离、报价规格、订单注释与结算记录可能因券商而异。重启及断线恢复受终端状态与可见账户历史完整性影响。不同券商的执行表现须经终端实测。"],"riskDiscTitle":["Trading risk disclosure.","交易风险披露。"],"riskDiscLead":["Leveraged gold trading can result in substantial losses. This official product page describes the strategy and its risks. It does not provide live signals, trading instructions, recommended settings or return promises.","黄金杠杆交易可能造成重大亏损。本官方产品页用于介绍策略原理和交易风险，不提供实时信号、交易指引、参数推荐或收益承诺。"],"d1t":["Trend quality and reversal","趋势质量与反转"],"d1":["The continuation logic fits the structure of a sustained directional move. EMA alignment can lag, and current-bar readings can change intrabar. Choppy markets can produce repeated signals, while sharp reversals can affect multiple accumulated layers.","顺向追加的结构更贴合持续单边行情。EMA 排列会滞后，未收线读数会变化。震荡可能产生反复信号，快速反转可同时影响已累积的多个仓位。"],"d2t":["Gross exposure and paired exits","总敞口与配对退出"],"d2":["Opposing positions can reduce net directional exposure while retaining gross positions, costs and margin demands. Sequential closes can expose one leg to price changes or execution failure.","反向仓位可以减少方向性净敞口，但总持仓、成本及保证金占用仍在。逐笔平仓可能让未平的一腿暴露在价格波动或执行失败中。"],"d3t":["Execution and operational risk","成交及运行风险"],"d3":["Gaps, spread expansion, slippage, low liquidity, trade restrictions and network outages can delay or prevent exits. Local state is terminal-specific. Incomplete history or unsupported broker settlement can suspend part of the protection. A stop threshold is a trigger, never an absolute loss ceiling.","跳空、点差扩大、滑点、流动性不足、交易限制和网络中断，都可能延迟退出或导致退出失败。状态保存在本终端。历史不全或券商结算类型不受支持，可使部分保护暂停。止损阈值是触发条件，不是实际损失的绝对上限。"],"d4t":["Historical and future performance","历史表现与未来结果"],"d4":["Historical tests depend on their data, execution assumptions and market conditions. Actual trading results can differ materially. Past performance does not guarantee future results.","历史测试结果取决于数据、成交假设及当时的市场环境，实盘表现可能与之有显著差异。过往表现不代表未来结果。"],"footer":["HUIYING QUANT is the sole official publisher of HUIYING GOLD V6.20.","匯鹰·量化是 HUIYING GOLD V6.20 的唯一官方发布方。"],"footerRisk":["Strategy documentation and trading risk disclosure","策略说明与交易风险披露"],"heroDiagram":["Strategy in motion","策略动态回放"],"heroMethods":["EMA identifies direction. ATR can widen the spacing between entries.","EMA 判断方向，ATR 可扩大加仓间距。"],"heroLong":["Long","多头"],"heroShort":["Short","空头"],"heroSide":["Illustration direction","切换示意方向"],"heroGraph":["Simulated gold candlesticks. The current candle updates tick by tick, and entry markers appear as illustrated price levels are crossed.","模拟黄金 K 线逐笔更新。价格越过示意价位时，相应的建仓标记会亮起。"],"entryOne":["Initial order","首单"],"entryTwo":["First add-on","第一次追加"],"entryThree":["Second add-on","第二次追加"],"exitFlow":["Risk trigger → Exit task → Confirm orders cleared","风控触发 → 执行退出 → 核实订单清零"],"exitPath":["Exit path","退出路径"],"replayLabel":["SIMULATED REPLAY","模拟行情回放"],"replayPause":["Pause","暂停"],"replayPlay":["Play","播放"],"replayReset":["Restart","重播"],"panelAccountT":["Account and strategy","账户与策略分开显示"],"panelAccountP":["Balance and equity describe the account. Long and short exposure describes orders managed by this EA.","余额和净值反映账户情况。多空持仓只统计本 EA 管理的订单。"],"panelRiskT":["Risk and recovery","风控状态与恢复"],"panelRiskP":["A paused entry state and a pending exit are distinct. The panel surfaces the reason and reflects the separate confirmation used when required.","暂停开仓与退出待完成可分别查看。面板提供状态原因，必要时恢复操作需要二次确认。"],"panelCommandT":["Controls stay visible","常用控件集中在底部"],"panelCommandP":["The MT4 panel can be dragged or collapsed. Close-all, side exits, pair exit, pause and resume are represented below.","MT4 实际面板可拖动、折叠。全平、分侧平仓、配对退出、暂停与恢复控件集中在底部。"],"panelDemo":["INTERFACE DEMO","界面演示"],"panelSamples":["Sample data · USD","示例数据 · USD"],"panelModes":["Demo state","切换演示状态"],"panelNormal":["Monitoring","运行监控"],"panelRisk":["Risk pause","风控暂停"],"panelPair":["Pair exit","配对退出"],"panelOrders":["EA positions · orders / lots","本 EA 持仓 · 笔数／手数"],"panelExecution":["Execution and risk","执行与风控"],"panelCommands":["MT4 controls","MT4 控件"],"panelDataHint":["Sample account values","账户示例数值"],"pNormalAction":["Monitoring conditions","等待入场或加仓条件"],"pRiskAction":["Exit pending confirmation","退出待确认"],"pPairAction":["Verifying selected tickets","正在核对配对订单"],"pNone":["None","无"],"pLocked":["Locked","锁仓中"],"pLockTime":["08 min","8 分钟"],"pLongTrend":["Uptrend","上升趋势"],"pNeutral":["Neutral","无明确趋势"],"pYes":["Yes","是"],"pAwait":["Pending","待核对"]};
const createReplay = function createReplay() {
  const history = [-13,-10,-12,-8,-6,-9,-7,-11,-9,-7,-5,-8,-4,-6,-3,-5,-2,1,-2,0,-1,1.2];
  const sequence = [3.2,8.7,14.4,11.8,15.9,21,18.9,28.8,24.9,34,30.3,46,43.2,50,46,59,54,73.8,67.6,82,76.4,68.5,74,71.3];
  const thresholds = [12,34,68];
  const trace = [...history,...sequence].map((close,i,all) => {
    const open = i ? all[i-1] : close - 1;
    const swing = close-open;
    const sign = swing >= 0 ? 1 : -1;
    const retrace = 1.4+(i*7%5)*.7;
    const extension = .9+(i*11%7)*.55;
    return [open,open+swing*.22,open-sign*retrace,open+swing*.57,close+sign*extension,close-swing*.16,close];
  });
  const pre = history.length;
  const ticks = trace[0].length-1;
  const lastFrame = sequence.length*ticks-1;
  const right = 458;
  const axisY = v => (228-(v+22)*1.86).toFixed(2);
  const price = v => (2350+v*.15).toFixed(2);
  const xAt = (index,start) => (18+(index-start)*13.65).toFixed(2);
  function project(frame, short) {
    const completed = Math.floor(frame/ticks);
    const current = pre+completed;
    const slice = frame < 0 ? ticks : frame%ticks+1;
    const start = Math.max(0,current-31);
    const last = Math.max(pre-1,current);
    const mirror = v => short ? 74-v : v;
    const pos = v => axisY(mirror(v));
    let houseEMA = trace[0][0];
    const ema = [];
    const hits = Array(thresholds.length).fill(-1);
    let currentPrice = trace[pre-1][ticks];
    let up = true;
    const candles = [];
    trace.slice(0,last+1).forEach((bar,index) => {
      const visibleTicks = index === current && frame >= 0 ? bar.slice(0,slice+1) : bar;
      const open = bar[0];
      const close = visibleTicks[visibleTicks.length-1];
      const high = Math.max(...visibleTicks), low = Math.min(...visibleTicks);
      if (index >= pre) thresholds.forEach((level,j) => {
        if (hits[j] < 0 && high >= level) hits[j] = index;
      });
      houseEMA += (close-houseEMA)*.19;
      if(index < start) return;
      const x = xAt(index,start);
      const openY = Number(pos(open)), closeY = Number(pos(close));
      const height = Math.max(1.35, Math.abs(openY-closeY));
      const rise = short ? close <= open : close >= open;
      up = rise;
      candles.push('<g class="replay-candle '+(rise?'replay-up':'replay-down')+(index===last?' replay-current':'')+'"><path d="M'+x+' '+pos(high)+'V'+pos(low)+'"/><rect x="'+(Number(x)-3.6).toFixed(2)+'" y="'+Math.min(openY,closeY).toFixed(2)+'" width="7.2" height="'+height.toFixed(2)+'" rx="1"/></g>');
      ema.push(x+' '+pos(houseEMA));
      currentPrice = close;
    });
    const tickPos = Number(pos(currentPrice));
    const tagY = Math.min(222,Math.max(11,tickPos));
    const axis = [-15,5,25,45,65,85].map(v => {
      const y = axisY(v);
      return '<path d="M0 '+y+'H'+right+'"/><text x="468" y="'+y+'" dy=".33em">'+price(v)+'</text>';
    }).join('');
    const marks = hits.map((index,i) => {
      const at = thresholds[i];
      const y = Number(pos(at));
      if(index<0 || index<start) return '';
      const x = xAt(index,start);
      const badgeY = y+(short?15:-15);
      return '<g class="replay-hit"><path d="M'+x+' '+y+'H'+right+'"/><path class="replay-stem" d="M'+x+' '+y+'V'+badgeY+'"/><circle class="replay-fill" cx="'+x+'" cy="'+y+'" r="3"/><circle class="replay-mark" cx="'+x+'" cy="'+badgeY+'" r="8.1"/><text x="'+x+'" y="'+badgeY+'" dy=".34em">'+(i+1)+'</text></g>';
    }).join('');
    const next = hits.indexOf(-1);
    const pending = next===-1 ? '' : '<path class="replay-pending" d="M'+xAt(last,start)+' '+pos(thresholds[next])+'H'+right+'"/>';
    const lastLine = '<g class="replay-price '+(up?'replay-up':'replay-down')+'"><path d="M'+xAt(last,start)+' '+tickPos+'H'+right+'"/><rect x="459" y="'+(tagY-8).toFixed(1)+'" width="64" height="16" rx="3"/><text x="491" y="'+tagY.toFixed(1)+'" dy=".34em">'+price(mirror(currentPrice))+'</text></g>';
    return {
      markup:'<g class="replay-axis">'+axis+'</g>'+pending+candles.join('')+'<path class="replay-ema" d="M'+ema.join('L')+'"/>'+marks+lastLine,
      hits,
    };
  }
  return {project,lastFrame};
};
(() => {
  const root = document.documentElement;
  const langButtons = [...document.querySelectorAll('[data-language]')];
  const localized = [...document.querySelectorAll('[data-t], [data-a]')];
  const storageKey = 'huiying-gold620-language';

  function setLanguage(language) {
    const isChinese = language === 'zh';
    const column = Number(isChinese);
    root.lang = isChinese ? 'zh-CN' : 'en';
    localized.forEach(node => {
      if (node.dataset.t) node.textContent = locales[node.dataset.t][column];
      if (node.dataset.a) node.setAttribute('aria-label', locales[node.dataset.a][column]);
    });
    document.title = locales.title[column];
    document.querySelector('meta[name="description"]').content = locales.description[column];
    langButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    try { localStorage.setItem(storageKey, language); } catch {}
    document.dispatchEvent(new Event('gold-language'));
  }

  let stored;
  try { stored = localStorage.getItem(storageKey); } catch {}
  setLanguage(stored === 'zh' ? 'zh' : 'en');
  langButtons.forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });

  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  function setMenu(expanded) {
    menuToggle.setAttribute('aria-expanded', String(expanded));
    menu.classList.toggle('open', expanded);
  }
  menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  const links = [...menu.querySelectorAll('a')];
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.querySelectorAll('.chart').forEach(chart => {
    const sideButtons = [...chart.querySelectorAll('[data-side]')];
    sideButtons.forEach(button => button.addEventListener('click', () => {
      chart.classList.toggle('short', button.dataset.side === 'short');
      sideButtons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
    }));
  });

  const panelToggle = document.getElementById('panel-toggle');
  const panel = document.getElementById('panel-body');
  panelToggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    panelToggle.setAttribute('aria-expanded', String(!panel.hidden));
    panelToggle.textContent = panel.hidden ? '+' : '−';
  });

  const sections = [...document.querySelectorAll('main section')];
  const topLink = document.querySelector('.back-top');
  let frame = 0;
  function updateNavigation() {
    frame = 0;
    const active = [...sections].reverse().find(section => section.getBoundingClientRect().top <= 155);
    links.forEach(link => {
      if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    topLink.classList.toggle('shown', window.scrollY > 520);
  }
  function queueNavigationUpdate() {
    if (!frame) frame = window.requestAnimationFrame(updateNavigation);
  }
  window.addEventListener('scroll', queueNavigationUpdate, { passive: true });
  window.addEventListener('resize', queueNavigationUpdate);
  updateNavigation();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    document.querySelectorAll('.section-head, .diagram, .terminal').forEach(node => observer.observe(node));
  }
})();

(() => {
  const frameElement = document.querySelector('[data-side-chart]');
  const scene = document.getElementById('replay-prices');
  const pause = document.getElementById('replay-toggle');
  const pauseLabel = pause.querySelector('[data-t]');
  const restart = document.getElementById('replay-reset');
  const markers = [...frameElement.querySelectorAll('.hero-plot-key li')];
  const directions = [...frameElement.querySelectorAll('[data-side]')];
  const model = createReplay();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tickTiming = [93,146,115,172,104,131];
  let frame = reduced.matches ? model.lastFrame : -1;
  let running = !reduced.matches;
  let short = false;
  let timer;
  let visible = !('IntersectionObserver' in window);

  function render() {
    const state = model.project(frame,short);
    scene.innerHTML = state.markup;
    markers.forEach((marker,i) => marker.classList.toggle('is-hit',state.hits[i] >= 0));
    frameElement.dataset.replayFrame = String(frame);
    frameElement.dataset.replayState = running ? 'running' : 'paused';
    const key = running ? 'replayPause' : 'replayPlay';
    pauseLabel.dataset.t = key;
    pauseLabel.textContent = locales[key][Number(document.documentElement.lang === 'zh-CN')];
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || !running || document.hidden) return;
    const delay = frame === model.lastFrame ? 2900 : frame < 0 ? 480 : tickTiming[frame%tickTiming.length];
    timer = setTimeout(() => {
      frame = frame === model.lastFrame ? -1 : frame+1;
      render();
      schedule();
    },delay);
  }

  directions.forEach(button => button.addEventListener('click',() => {
    const nextShort = button.dataset.side === 'short';
    if (nextShort === short) return;
    short = nextShort;
    frameElement.classList.toggle('short',short);
    directions.forEach(other => other.setAttribute('aria-pressed',String(other===button)));
    frame = running ? -1 : model.lastFrame;
    render();
    schedule();
  }));
  pause.addEventListener('click',() => {
    running = !running;
    if (running && frame === model.lastFrame) frame = -1;
    render();
    schedule();
  });
  restart.addEventListener('click',() => {
    frame = -1;
    running = true;
    render();
    schedule();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    },{threshold:.10});
    observer.observe(frameElement);
  }
  document.addEventListener('visibilitychange',schedule);
  if (reduced.addEventListener) reduced.addEventListener('change',event => {
    if (!event.matches) return;
    running = false;
    frame = model.lastFrame;
    render();
    schedule();
  });
  render();
  schedule();
})();

(() => {
  const panel = document.querySelector('[data-panel-demo]');
  const tabs = [...panel.querySelectorAll('[data-demo-state]')];
  const fields = [...panel.querySelectorAll('[data-demo-value]')];
  const values = {
    normal:{balance:'3,000.00',equity:'2,987.60',pl:'−12.40',status:['pNormalAction'],buy:'2 · 0.03',sell:'0 · 0.00',lock:['pNone'],lockTime:'—',best:'—',unlocks:'0',trend:['pLongTrend',' · 24'],filled:['pYes'],peak:'0.41%'},
    risk:{balance:'3,000.00',equity:'2,498.00',pl:'−502.00',status:['pRiskAction'],buy:'3 · 0.08',sell:'0 · 0.00',lock:['pNone'],lockTime:'—',best:'—',unlocks:'0',trend:['pNeutral',' · 58'],filled:['pYes'],peak:'16.73%'},
    pair:{balance:'3,000.00',equity:'2,978.20',pl:'−21.80',status:['pPairAction'],buy:'2 · 0.03',sell:'2 · 0.03',lock:['pLocked'],lockTime:['pLockTime'],best:'−3.20',unlocks:'0',trend:['pNeutral',' · 29'],filled:['pYes'],peak:'0.73%'}
  };
  function show(mode) {
    panel.dataset.state = mode;
    const column = Number(document.documentElement.lang==='zh-CN');
    fields.forEach(field => {
      const value = values[mode][field.dataset.demoValue];
      field.textContent = Array.isArray(value) ? locales[value[0]][column]+(value[1]||'') : value;
    });
    tabs.forEach(tab => tab.setAttribute('aria-pressed',String(tab.dataset.demoState===mode)));
  }
  tabs.forEach(tab => tab.addEventListener('click',() => show(tab.dataset.demoState)));
  document.addEventListener('gold-language',() => show(panel.dataset.state));
  show('normal');
})();
