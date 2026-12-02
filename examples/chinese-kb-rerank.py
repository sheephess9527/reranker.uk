"""Reproduce the reranker.uk Chinese support experiment on CPU with Python 3.

pip install numpy onnxruntime==1.32.0 tokenizers==0.23.3
python chinese-kb-rerank.py /path/to/model-directory

Download tokenizer.json and onnx/model_quantized.onnx into that directory
(flat layout) from Xenova/bge-reranker-base revision
280bcc27a84e0b898c251e06fddb25171bd9b101. No API key is used.
"""
import json
import math
import re
import statistics
import sys
import time
from collections import Counter
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

# Invented help centre. Each answer key points to one passage.
DOCS = {
    "invoice": "电子发票开错抬头，申请红冲后，重新填写公司名称开票。",
    "email": "修改接收发票的邮箱，请在账单设置中更新收件地址。",
    "receipt": "发票下载入口在订单详情，点击下载可获取 PDF 文件。",
    "cancel": "关闭自动续费后，会员权益持续到当前计费周期结束。",
    "refund": "重复扣款请提交两笔交易流水号，客服核实后原路退款。",
    "card": "银行卡被拒付时，先检查余额，再联系发卡行。",
    "mfa": "手机丢失无法获取动态验证码时，可用恢复码登录账号。",
    "password": "忘记登录密码时，在登录页通过注册邮箱重置密码。",
    "timeout": "错误码 E504 表示上游请求超时，请稍后重试。",
    "limit": "错误码 E429 表示超过频率限制，请降低并发并延迟重试。",
    "export": "导出团队成员名单，需要管理员在成员管理页下载 CSV。",
    "invite": "新同事加入团队，需要管理员在成员管理页发送邀请。",
}
QUERIES = [
    ("发票抬头开错了怎么办", "invoice"),
    ("以后别再每个月从我卡里扣钱了", "cancel"),
    ("同一笔订单付了两次怎么退一笔", "refund"),
    ("手机不见了收不到登录验证码", "mfa"),
    ("E429", "limit"),
    ("下载团队成员名单", "export"),
    ("怎样让新员工进工作区", "invite"),
    ("去哪里拿电子票据的 PDF", "receipt"),
]


def tokens(text):
    # Overlapping character bigrams for Han, full tokens for codes/Latin.
    out = []
    for word in re.findall(r"[\u4e00-\u9fff]+|[a-z0-9]+", text.lower()):
        if len(word) > 1 and "\u4e00" <= word[0] <= "\u9fff":
            out.extend(word[i:i+2] for i in range(len(word)-1))
        else:
            out.append(word)
    return out


def retrieve(query, counts, avg_len):
    scores = dict.fromkeys(DOCS, 0.0)
    for term in set(tokens(query)):
        df = sum(term in c for c in counts.values())
        idf = math.log1p((len(DOCS) - df + .5) / (df + .5))
        for key, count in counts.items():
            tf = count[term]
            scores[key] += idf * tf * 2.2 / (tf + 1.2 * (.25 + .75 * count.total() / avg_len))
    return sorted(scores, key=scores.get, reverse=True)[:5]  # insertion order breaks ties


def main(directory):
    tokenizer = Tokenizer.from_file(str(directory / "tokenizer.json"))
    tokenizer.enable_padding(pad_id=1, pad_token="<pad>")
    tokenizer.enable_truncation(max_length=512)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    session = ort.InferenceSession(str(directory / "model_quantized.onnx"), opts,
                                   providers=["CPUExecutionProvider"])
    counts = {k: Counter(tokens(v)) for k, v in DOCS.items()}
    avg_len = statistics.mean(c.total() for c in counts.values())

    def rerank(query, candidates):
        pairs = tokenizer.encode_batch([(query, DOCS[k]) for k in candidates])
        inputs = {"input_ids": np.array([p.ids for p in pairs], dtype=np.int64),
                  "attention_mask": np.array([p.attention_mask for p in pairs], dtype=np.int64)}
        scores = session.run(None, inputs)[0].ravel()
        return sorted(candidates, key=dict(zip(candidates, scores)).get, reverse=True)

    rerank(QUERIES[0][0], retrieve(QUERIES[0][0], counts, avg_len))
    timings = []
    ranks = []
    for query, gold in QUERIES:
        candidates = retrieve(query, counts, avg_len)
        start = time.perf_counter()
        ranked = rerank(query, candidates)
        timings.append(1000 * (time.perf_counter() - start))
        rank = lambda items: items.index(gold) + 1 if gold in items else None
        ranks.append((rank(candidates), rank(ranked)))
        print(json.dumps([query, gold, candidates, ranked, ranks[-1]], ensure_ascii=False))
    for column in zip(*ranks):
        print("Hit@1", column.count(1) / len(column), "MRR@5",
              statistics.mean(1 / r if r else 0 for r in column))
    print("Median rerank ms", round(statistics.median(timings), 1))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
