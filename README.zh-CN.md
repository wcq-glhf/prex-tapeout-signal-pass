# PREX Signal Pass + Strategy Guard

**先免费体验 3 条真实行情提醒，再决定是否持有 PREX NAND 继续使用。**

[打开演示](https://test.prex.best/tapeout) · [English](README.md) · [X Layer 项目](https://www.tapeout.net/#l2/xlayer/0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9) · [部署信息](deployment.json)

PREX 的主要产品是面向普通用户的 AI 策略创建与执行平台。这次 TapeOut 参赛模块为真实行情研究提醒增加了一个公开的链上准入电路，以及具有实际使用场景的 NAND 持仓权限。不是把整套 AI、行情数据或交易引擎搬到链上。

## 怎么用

1. 打开测试站演示，项目介绍和电路演示可以公开查看。
2. 登录 PREX，在参赛页绑定 Telegram，不必连接钱包。
3. 主动点击开始体验，获得累计 3 条提醒；体验期间也能设置币种、等级和每天上限。
4. 只推送新产生且符合条件的真实行情信号。没有合适信号不强行发送，也不扣额度；通信测试不扣额度。发送结果未知时会暂占名额，不自动重发。
5. 体验用完后，自愿在 X Layer 铸造并保留至少 1 个 PREX NAND，签名验证钱包归属后继续使用。历史信号保留，日上限和去重规则仍生效。

这是累计 3 条体验，不是每天重新送 3 条。提醒带有“测试环境 / STAGING”标记，独立保存参赛订阅。`/stop_test` 只关闭参赛提醒，不影响正式订阅。

## 链上到底做什么

PREX 在链下计算信号质量、风险和流动性三个布尔输入；X Layer 上的 TapeOut 电路计算：

```text
ALLOW = SIGNAL_OK && RISK_OK && LIQUIDITY_OK
```

三个条件全满足才输出 ALLOW，否则输出 BLOCK。电路为 3 输入、1 输出、0 时序位、6 个 NAND 门。推送还必须通过原信号有效性、用户主动订阅、体验额度或 NAND 持仓、频率与去重检查。链上验证失败不放行。

链上 view 调用并不等于每条信号都发送了交易；公开回执和快照哈希不等于不可篡改的链上历史，也不能证明链下输入本身真实正确。

## 已部署信息

| 项目 | 内容 |
| --- | --- |
| 网络 | X Layer 主网，196 |
| Processor | `0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9` |
| 部署钱包 | `0x6c6884FBff754001CEcc415A72f9d724A83a9730` |
| Transistor | `0x589acfD146608B8Bc85C1c9a4304F0A2999a1705` |
| NAND token ID | ERC-1155，`0` |
| Circuit ID / TapeID | `1` / `1.2.270` |
| 名称 / 符号 | PREX Strategy Guard / PXGUARD |
| 公开发行供应量 | 100,000 |
| 公开单位铸造价 | 0.00066 OKB，协议费和 Gas 另计 |
| 单钱包上限 | 无 |

价格与费用以官方铸造页实时显示为准。流片消耗的 NAND 与生成的 Circuit NFT 是不同资产，持有电路不等于仍持有未消耗的 NAND。

网站在测试域名，Processor 和 Circuit 在 X Layer 主网。本参赛模块不会下单，不改变 PREX 生产环境的交易与信号服务。

## 本仓库公开了什么

- 项目说明、公开地址、发行参数和评委体验步骤；
- 已公开的固定六门电路及全部 8 种输入的测试；
- 无需凭证的只读接口验证客户端。

**不包含** PREX 的私有因子、筛选阈值、模型提示词、市场扫描算法、回测框架、交易执行引擎、订阅数据库或任何密钥。这里是开源参赛配套模块，不是整个 PREX 平台开源。

Node.js 22+，不需要安装依赖：

```bash
git clone https://github.com/wcq-glhf/prex-tapeout-signal-pass.git
cd prex-tapeout-signal-pass
npm test
```

`npm test` 完全离线。可选执行 `npm run verify:demo`，读取 PREX 公共接口并比较 8 种输入结果，不签名、不转账、不发 Telegram、不启用订阅。这是接口一致性检查，不是独立 RPC 证明。[复现说明](docs/REPRODUCE.md)。

已确认 Telegram 通信测试送达；“真实持币用户继续接收合格信号”的最后完整验收尚未完成，不把模拟测试写成真实成功记录。

网站：https://prex.best · X：https://x.com/No_tariff3 · Telegram：@WARD999999 · 邮箱：hello@prex.best

信号仅供研究参考，不保证收益，不自动购买 NAND，不自动交易或分润。
