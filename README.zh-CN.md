# PREX 观点挑战 · X Layer TapeOut

[打开观点广场](https://prex.best/perspectives.html?view=opinions) · [English](README.md) · [查看 TapeOut 部署](https://www.tapeout.net/#l2/xlayer/0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9)

PREX 是一个面向全球市场的 AI 交易平台。「观点挑战」让用户在结果公布前记录自己的市场判断，事后用事先约定的公开数据源和判定条件复盘。本次演示复用了 PREX 已部署在 X Layer 的 TapeOut 电路，来复核判定分支。

## 体验 CPI 历史回放

1. 打开 [PREX 观点广场](https://prex.best/perspectives.html?view=opinions)，进入「观点挑战」。
2. 找到「2026 · 10 CPI」历史回放，点击「复核历史回放」。这一流程无需登录、连接钱包、购买 NAND 或发起交易。
3. 查看数据来源和链上返回值。题目是：2026 年 10 月，美国 CPI-U 季调后环比是否**严格高于 0.4%**？[美国劳工统计局的发布](https://www.bls.gov/news.release/archives/cpi_11102026.htm)是 **+0.4%**，等于门槛，因此命中「不高于」。

| 回放分支 | TapeOut Circuit #1 输入 | 返回值 | 是否匹配实际结果 |
| --- | --- | --- | --- |
| 高于 0.4% | `0x03` | `0x00` | 否 |
| 不高于 0.4% | `0x07` | `0x01` | 是 |

这是历史样例，不接受投票、不计入成绩，也不涉及交易。[公开只读回放接口](https://prex.best/api/perspectives/challenge?replay=1)可直接查看结果和两路返回值。

## PREX 和 TapeOut 分别做什么？

PREX 读取公开结果、比较门槛，并把候选分支是否匹配编码为布尔值。本次回放的前两位固定为真，第三位承载比较结果。X Layer 上已部署的六 NAND 门电路计算三个位的逻辑与，通过只读调用返回结果。**TapeOut 不验证原始 CPI 数据、不在链上比较原始数值，也不验证或存储用户投票。**

| 部署项 | 值 |
| --- | --- |
| 网络 | X Layer 主网（Chain ID `196`） |
| Processor | `0xA7d2cc2e032366612a1aeae4707aC1aD10C7A4a9` |
| Circuit ID / TapeID | `1` / `1.2.270` |

可查看[部署清单](deployment.json)和[电路网表、真值表与独立 RPC 核验方式](docs/CIRCUIT.md)。`npm test`（Node.js 22+，无需安装依赖）离线检查公开电路；网页回放接口展示托管演示的返回值，不代替独立 RPC 核验。

## 公开范围

本仓库公开电路、测试和说明，不包含 PREX 的行情处理逻辑、模型提示词、私有策略、回测框架或交易执行引擎。

同一电路最初用于 Signal Pass。[旧版中文说明](https://github.com/wcq-glhf/prex-tapeout-signal-pass/blob/9d9d29b75fdbe449fff09010cd264ceb0b1367f7/README.zh-CN.md)保留了当时的 Telegram/NAND 演示；已有的 `npm run verify:demo` 仍针对那个版本，并非本次观点挑战。
