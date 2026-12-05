---
title: Putting a model in production
group: Practice
order: 4
summary: Batch vs real-time serving on AWS, a latency budget, and monitoring drift with PSI.
---

![Serving architecture](/images/notes/mp-1.webp)

The first question for production is whether it's **batch** or **real time**.

## Batch

Build an ETL pipeline that periodically (hourly, daily or weekly, depending on the business need) processes raw transaction data into the features the model needs, and store them in S3.

Then productionize **inference** with a scheduled SageMaker job, such as Processing or Batch Transform. The job reads features from S3, loads the trained model, scores the batch and writes predictions back to S3 or a downstream database.

Passing **new feature data through a trained model to get predictions** is called **inference**.

## Real time

1. Transaction happens → API Gateway (validates, authenticates)
2. API Gateway → Lambda (orchestrator)
3. Lambda → DynamoDB: a simple key lookup for the card's **precomputed** velocity aggregates (not live computation)
4. Separately and continuously, a Kafka/Kinesis stream with Flink/Kafka Streams **computes** those aggregates and keeps DynamoDB updated
5. Lambda assembles the payload (raw transaction fields + fetched aggregates)
6. Lambda → SageMaker endpoint: preprocessing (encoding and scaling with transformations fit at training time) + prediction
7. SageMaker → Lambda → API Gateway → response to the caller

### Walking one transaction through

**It starts at API Gateway.** This is the front door. It checks the caller is authenticated, validates the payload has the expected fields, and rate-limits so a spike can't overwhelm anything downstream. A bad request is rejected here, so Lambda never wakes up and you don't pay compute or latency for it.

*AWS Lambda is a serverless compute service: it runs code in response to events without you managing servers.*

**API Gateway hands the request to Lambda,** the orchestrator. Lambda doesn't score fraud itself; it conducts. First it reads the **feature store** (DynamoDB or ElastiCache) for precomputed features: the account's transaction velocity over 24 hours, checks deposited this week, average check amount. A separate streaming pipeline keeps those rolling stats updated, so Lambda just reads them in single-digit milliseconds.

*DynamoDB is a fully managed NoSQL key-value and document database.*

*Kafka and Kinesis are streaming platforms for continuous, high-throughput event flows.*

Flink consumes transaction events from Kinesis and computes stateful features such as velocity and rolling aggregates, which land in DynamoDB. At inference time, Lambda combines the current transaction with the latest features from DynamoDB and sends that payload to the SageMaker endpoint.

**SageMaker scores it.** This is where the model lives: for example XGBoost on the structured features, and possibly a CNN on a check image to spot tampering. It returns a fraud probability.

*A SageMaker endpoint is a live URL where a deployed model receives data and returns predictions.*

**The score goes to a decision engine.** Business logic compares it to thresholds tuned by weighing the cost of a false positive (a good customer held up) against a false negative (fraud let through). The outcome is **approve**, **decline**, or **step-up** to a human analyst for borderline cases.

**The decision flows back** through Lambda and API Gateway to the calling system as an HTTP response.

**Monitoring runs alongside, outside the request path:** CloudWatch tracks latency and error rates, and SageMaker Model Monitor watches for feature drift, because fraud patterns change as fraudsters adapt.

That structure (front door → orchestration → enrichment → scoring → decisioning → response, with monitoring in parallel) is a clean six-beat story that maps onto the diagram and invites follow-ups like "tell me about the feature store" or "how do you pick thresholds".

## Real-time latency budget

For a 150 ms end-to-end decision:

- Gateway to scoring service: ~10 ms
- Feature store lookups (Redis / DynamoDB): ~20–40 ms
- Model inference: ~5–20 ms
- Network back and serialization: ~10 ms
- Buffer: ~50 ms

The feature store lookup is often the bottleneck. To keep it fast:

- Use an in-memory store like Redis, sharded by entity (card hash, user ID).
- Batch all lookups into one pipelined request.
- Load the model into memory once at startup. With LightGBM, scoring one transaction takes about 1–5 ms.

```txt
BAD:  reload the model from disk on every request
      → disk I/O and deserialization on every prediction

GOOD: load the model once at startup, keep it in memory,
      and reuse it for every request
```

- Serve with a model server (TorchServe, Triton or FastAPI) behind autoscaling. Keep the scoring service stateless so it scales easily.

## Monitoring

**SageMaker Model Monitor does the drift detection.** On its schedule (e.g. hourly) it compares the training baseline to live traffic and reports the divergence per feature.

Monitor three levels:

1. **Feature drift:** compare production distributions of key features (amount, velocity, merchant category, geography, device, channel) to the baseline.
2. **Prediction drift:** changes in the score distribution and in approve, step-up and decline rates.
3. **Performance and concept drift:** once labels like chargebacks arrive, track precision, recall, false-positive rate, fraud loss and false declines.

If any cross a threshold, investigate and possibly retrain.

### What "compare distributions" means

Instead of comparing the average transaction amount, compare how the **whole feature is distributed**:

| Transaction amount | Training | Production |
| --- | --- | --- |
| $0–50 | 40% | 20% |
| $50–100 | 30% | 25% |
| $100–500 | 20% | 30% |
| $500+ | 10% | 25% |

Production has clearly shifted toward higher amounts.

**PSI (population stability index)** puts one number on that difference:

![PSI formula](/images/notes/mp-2.webp)

Expected is the training (reference) distribution and Actual is production. Bin the feature and compare the share in each bin; bigger differences mean a bigger PSI.

**Rules of thumb:**

- **PSI < 0.10:** little or no shift
- **0.10–0.25:** moderate shift; investigate
- **> 0.25:** substantial shift

**CloudWatch is where results are published, not computed.** Model Monitor emits metrics such as `feature_baseline_drift_check_violations` to CloudWatch, which stores them over time, graphs them and lets you set alarms.
