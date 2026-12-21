# Trace

Recorded 32,792 events over 28.86s.

| Category |     % |   Time |  Count |
| -------- | ----: | -----: | -----: |
| Script   | 99.1% | 28.59s | 32,790 |
| Other    |  0.0% |    0ms |      2 |

## Threads

Threads with the most time in spans.

|     % |   Time |  Count | Thread                         |
| ----: | -----: | -----: | ------------------------------ |
| 99.1% | 28.59s | 32,790 | `python / thread 399 (python)` |
|  0.0% |    0ms |      2 | `(unnamed) / (unnamed)`        |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |    Time | Count |   Mean |     Max | Span                                                         |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------------ |
| 53.2% |  15.34s |   735 | 20.9ms | 419.8ms | `aten::mm`                                                   |
|  8.6% |   2.47s |   625 |  3.9ms |  49.0ms | `aten::mul_`                                                 |
|  6.6% |   1.91s |   375 |  5.1ms |  83.7ms | `aten::lerp_`                                                |
|  3.4% | 981.0ms |   870 |  1.1ms |  40.8ms | `aten::add_`                                                 |
|  3.1% | 896.8ms |   375 |  2.4ms |  44.8ms | `aten::addcdiv_`                                             |
|  2.7% | 787.5ms |   375 |  2.1ms |  36.2ms | `aten::sqrt`                                                 |
|  2.7% | 770.0ms |   375 |  2.1ms |  28.8ms | `aten::addcmul_`                                             |
|  2.4% | 702.4ms |   375 |  1.9ms |  33.2ms | `aten::div`                                                  |
|  2.0% | 590.3ms |   205 |  2.9ms |  36.6ms | `aten::fill_`                                                |
|  2.0% | 581.9ms |   130 |  4.5ms |  75.0ms | `aten::add`                                                  |
|  1.6% | 472.4ms |   125 |  3.8ms |  12.9ms | `aten::native_layer_norm_backward`                           |
|  1.3% | 372.4ms |    60 |  6.2ms |  25.4ms | `aten::cat`                                                  |
|  1.2% | 346.6ms |     5 | 69.3ms |  93.6ms | `Optimizer.step#AdamW.step`                                  |
|  1.2% | 339.8ms |    60 |  5.7ms |  29.9ms | `aten::gelu_backward`                                        |
|  1.2% | 337.2ms |    60 |  5.6ms |  15.4ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |
|  0.9% | 251.3ms |    60 |  4.2ms |  14.3ms | `aten::_scaled_dot_product_flash_attention_for_cpu`          |
|  0.8% | 220.8ms |     5 | 44.2ms |  55.1ms | `ProfilerStep`                                               |
|  0.8% | 216.6ms |   125 |  1.7ms |  10.3ms | `aten::native_layer_norm`                                    |
|  0.6% | 180.4ms |    60 |  3.0ms |  12.5ms | `aten::gelu`                                                 |
|  0.4% | 118.2ms |   245 |  0.5ms |   9.4ms | `autograd::engine::evaluate_function: MmBackward0`           |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `aten::mm`

|     % |   Time | Count |   Mean |     Max | Parent         |
| ----: | -----: | ----: | -----: | ------: | -------------- |
| 81.8% | 12.55s |   490 | 25.6ms | 419.8ms | `MmBackward0`  |
| 18.2% |  2.79s |   245 | 11.4ms | 131.6ms | `aten::matmul` |

##### `aten::mul_`

|      % |  Time | Count |  Mean |    Max | Parent                      |
| -----: | ----: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 2.47s |   625 | 3.9ms | 49.0ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

|      % |  Time | Count |  Mean |    Max | Parent                      |
| -----: | ----: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 1.91s |   375 | 5.1ms | 83.7ms | `Optimizer.step#AdamW.step` |

##### `aten::add_`

|     % |    Time | Count |  Mean |    Max | Parent                                                          |
| ----: | ------: | ----: | ----: | -----: | --------------------------------------------------------------- |
| 80.4% | 788.9ms |   750 | 1.1ms | 40.8ms | `Optimizer.step#AdamW.step`                                     |
| 19.6% | 192.1ms |   120 | 1.6ms | 11.5ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 896.8ms |   375 | 2.4ms | 44.8ms | `Optimizer.step#AdamW.step` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 787.5ms |   375 | 2.1ms | 36.2ms | `Optimizer.step#AdamW.step` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 770.0ms |   375 | 2.1ms | 28.8ms | `Optimizer.step#AdamW.step` |

##### `aten::div`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 702.4ms |   375 | 1.9ms | 33.2ms | `Optimizer.step#AdamW.step` |

##### `aten::fill_`

|     % |    Time | Count |  Mean |    Max | Parent            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 99.3% | 585.9ms |   195 | 3.0ms | 36.6ms | `aten::zero_`     |
|  0.7% |   4.4ms |     5 | 0.9ms |  1.4ms | `aten::sum`       |
| <0.1% |  25.6µs |     5 | 5.1µs | 11.5µs | `aten::ones_like` |

##### `aten::add`

|     % |    Time | Count |   Mean |    Max | Parent                                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------------------------- |
| 52.8% | 307.5ms |     5 | 61.5ms | 75.0ms | `autograd::engine::evaluate_function: EmbeddingBackward0` |
| 47.2% | 274.4ms |   125 |  2.2ms | 12.9ms | `ProfilerStep`                                            |

##### `aten::native_layer_norm_backward`

|      % |    Time | Count |  Mean |    Max | Parent                     |
| -----: | ------: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 472.4ms |   125 | 3.8ms | 12.9ms | `NativeLayerNormBackward0` |

##### `aten::cat`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 372.4ms |    60 | 6.2ms | 25.4ms | `SplitBackward0` |

##### `Optimizer.step#AdamW.step`

|      % |    Time | Count |   Mean |    Max | Parent         |
| -----: | ------: | ----: | -----: | -----: | -------------- |
| 100.0% | 346.6ms |     5 | 69.3ms | 93.6ms | `ProfilerStep` |

##### `aten::gelu_backward`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 339.8ms |    60 | 5.7ms | 29.9ms | `GeluBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |  Mean |    Max | Parent                                          |
| -----: | ------: | ----: | ----: | -----: | ----------------------------------------------- |
| 100.0% | 337.2ms |    60 | 5.6ms | 15.4ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu`

|      % |    Time | Count |  Mean |    Max | Parent                               |
| -----: | ------: | ----: | ----: | -----: | ------------------------------------ |
| 100.0% | 251.3ms |    60 | 4.2ms | 14.3ms | `aten::scaled_dot_product_attention` |

##### `aten::native_layer_norm`

|      % |    Time | Count |  Mean |    Max | Parent             |
| -----: | ------: | ----: | ----: | -----: | ------------------ |
| 100.0% | 216.6ms |   125 | 1.7ms | 10.3ms | `aten::layer_norm` |

##### `aten::gelu`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 180.4ms |    60 | 3.0ms | 12.5ms | `ProfilerStep` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |    Time | Count |  Mean |   Max | Parent         |
| -----: | ------: | ----: | ----: | ----: | -------------- |
| 100.0% | 118.2ms |   245 | 0.5ms | 9.4ms | `ProfilerStep` |

### Total time

Thread spans with the most time, including child spans.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |    Time | Count |   Mean |     Max | Span                                                                                 |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------ |
| 99.1% |  28.59s |     5 |  5.72s |   5.94s | `ProfilerStep`                                                                       |
| 53.2% |  15.34s |   735 | 20.9ms | 419.8ms | `aten::mm`                                                                           |
| 44.1% |  12.72s |   245 | 51.9ms | 723.8ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| 43.7% |  12.61s |   245 | 51.5ms | 714.4ms | `MmBackward0`                                                                        |
| 30.3% |   8.74s |     5 |  1.75s |   2.17s | `Optimizer.step#AdamW.step`                                                          |
|  9.8% |   2.84s |   245 | 11.6ms | 131.8ms | `aten::linear`                                                                       |
|  9.8% |   2.82s |   245 | 11.5ms | 131.7ms | `aten::matmul`                                                                       |
|  8.6% |   2.49s |   625 |  4.0ms |  49.1ms | `aten::mul_`                                                                         |
|  6.6% |   1.91s |   375 |  5.1ms |  83.7ms | `aten::lerp_`                                                                        |
|  3.5% |   1.01s |   870 |  1.2ms |  40.9ms | `aten::add_`                                                                         |
|  3.1% | 896.8ms |   375 |  2.4ms |  44.8ms | `aten::addcdiv_`                                                                     |
|  2.7% | 787.5ms |   375 |  2.1ms |  36.2ms | `aten::sqrt`                                                                         |
|  2.7% | 773.8ms |    60 | 12.9ms |  31.5ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |
|  2.7% | 770.0ms |   375 |  2.1ms |  28.8ms | `aten::addcmul_`                                                                     |
|  2.6% | 746.8ms |   125 |  6.0ms |  20.5ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0`                      |
|  2.6% | 744.4ms |    60 | 12.4ms |  30.8ms | `ScaledDotProductFlashAttentionForCpuBackward0`                                      |
|  2.6% | 742.9ms |    60 | 12.4ms |  30.8ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward`                         |
|  2.5% | 722.7ms |   375 |  1.9ms |  33.2ms | `aten::div`                                                                          |
|  2.0% | 590.3ms |   205 |  2.9ms |  36.6ms | `aten::fill_`                                                                        |
|  2.0% | 589.0ms |   320 |  1.8ms |  36.6ms | `aten::zero_`                                                                        |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `ProfilerStep`

|     % |  Time | Count |  Mean |   Max | Attribute | Value |
| ----: | ----: | ----: | ----: | ----: | --------- | ----- |
| 20.8% | 5.94s |     1 | 5.94s | 5.94s | `step`    | `10`  |
| 20.5% | 5.87s |     1 | 5.87s | 5.87s | `step`    | `13`  |
| 19.9% | 5.69s |     1 | 5.69s | 5.69s | `step`    | `12`  |
| 19.7% | 5.62s |     1 | 5.62s | 5.62s | `step`    | `11`  |
| 19.1% | 5.47s |     1 | 5.47s | 5.47s | `step`    | `14`  |

#### Threads

Threads with the largest contribution to each span's total time.

##### `ProfilerStep`

|      % |   Time | Count |  Mean |   Max | Thread                         |
| -----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 28.59s |     5 | 5.72s | 5.94s | `python / thread 399 (python)` |

##### `aten::mm`

|      % |   Time | Count |   Mean |     Max | Thread                         |
| -----: | -----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 15.34s |   735 | 20.9ms | 419.8ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |   Time | Count |   Mean |     Max | Thread                         |
| -----: | -----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 12.72s |   245 | 51.9ms | 723.8ms | `python / thread 399 (python)` |

##### `MmBackward0`

|      % |   Time | Count |   Mean |     Max | Thread                         |
| -----: | -----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 12.61s |   245 | 51.5ms | 714.4ms | `python / thread 399 (python)` |

##### `Optimizer.step#AdamW.step`

|      % |  Time | Count |  Mean |   Max | Thread                         |
| -----: | ----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 8.74s |     5 | 1.75s | 2.17s | `python / thread 399 (python)` |

##### `aten::linear`

|      % |  Time | Count |   Mean |     Max | Thread                         |
| -----: | ----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 2.84s |   245 | 11.6ms | 131.8ms | `python / thread 399 (python)` |

##### `aten::matmul`

|      % |  Time | Count |   Mean |     Max | Thread                         |
| -----: | ----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 2.82s |   245 | 11.5ms | 131.7ms | `python / thread 399 (python)` |

##### `aten::mul_`

|      % |  Time | Count |  Mean |    Max | Thread                         |
| -----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 2.49s |   625 | 4.0ms | 49.1ms | `python / thread 399 (python)` |

##### `aten::lerp_`

|      % |  Time | Count |  Mean |    Max | Thread                         |
| -----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 1.91s |   375 | 5.1ms | 83.7ms | `python / thread 399 (python)` |

##### `aten::add_`

|      % |  Time | Count |  Mean |    Max | Thread                         |
| -----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 1.01s |   870 | 1.2ms | 40.9ms | `python / thread 399 (python)` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 896.8ms |   375 | 2.4ms | 44.8ms | `python / thread 399 (python)` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 787.5ms |   375 | 2.1ms | 36.2ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |   Mean |    Max | Thread                         |
| -----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 100.0% | 773.8ms |    60 | 12.9ms | 31.5ms | `python / thread 399 (python)` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 770.0ms |   375 | 2.1ms | 28.8ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 746.8ms |   125 | 6.0ms | 20.5ms | `python / thread 399 (python)` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |   Mean |    Max | Thread                         |
| -----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 100.0% | 744.4ms |    60 | 12.4ms | 30.8ms | `python / thread 399 (python)` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |   Mean |    Max | Thread                         |
| -----: | ------: | ----: | -----: | -----: | ------------------------------ |
| 100.0% | 742.9ms |    60 | 12.4ms | 30.8ms | `python / thread 399 (python)` |

##### `aten::div`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 722.7ms |   375 | 1.9ms | 33.2ms | `python / thread 399 (python)` |

##### `aten::fill_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 590.3ms |   205 | 2.9ms | 36.6ms | `python / thread 399 (python)` |

##### `aten::zero_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 589.0ms |   320 | 1.8ms | 36.6ms | `python / thread 399 (python)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `aten::mm`

|     % |   Time | Count |   Mean |     Max | Parent         |
| ----: | -----: | ----: | -----: | ------: | -------------- |
| 81.8% | 12.56s |   490 | 25.6ms | 419.8ms | `MmBackward0`  |
| 18.2% |  2.79s |   245 | 11.4ms | 131.6ms | `aten::matmul` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |   Time | Count |   Mean |     Max | Parent         |
| -----: | -----: | ----: | -----: | ------: | -------------- |
| 100.0% | 12.72s |   245 | 51.9ms | 723.8ms | `ProfilerStep` |

##### `MmBackward0`

|      % |   Time | Count |   Mean |     Max | Parent                                             |
| -----: | -----: | ----: | -----: | ------: | -------------------------------------------------- |
| 100.0% | 12.61s |   245 | 51.5ms | 714.4ms | `autograd::engine::evaluate_function: MmBackward0` |

##### `Optimizer.step#AdamW.step`

|      % |  Time | Count |  Mean |   Max | Parent         |
| -----: | ----: | ----: | ----: | ----: | -------------- |
| 100.0% | 8.74s |     5 | 1.75s | 2.17s | `ProfilerStep` |

##### `aten::linear`

|      % |  Time | Count |   Mean |     Max | Parent         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 2.84s |   245 | 11.6ms | 131.8ms | `ProfilerStep` |

##### `aten::matmul`

|      % |  Time | Count |   Mean |     Max | Parent         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 2.82s |   245 | 11.5ms | 131.7ms | `aten::linear` |

##### `aten::mul_`

|      % |  Time | Count |  Mean |    Max | Parent                      |
| -----: | ----: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 2.49s |   625 | 4.0ms | 49.1ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

|      % |  Time | Count |  Mean |    Max | Parent                      |
| -----: | ----: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 1.91s |   375 | 5.1ms | 83.7ms | `Optimizer.step#AdamW.step` |

##### `aten::add_`

|     % |    Time | Count |  Mean |    Max | Parent                                                          |
| ----: | ------: | ----: | ----: | -----: | --------------------------------------------------------------- |
| 80.9% | 813.1ms |   750 | 1.1ms | 40.9ms | `Optimizer.step#AdamW.step`                                     |
| 19.1% | 192.1ms |   120 | 1.6ms | 11.5ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 896.8ms |   375 | 2.4ms | 44.8ms | `Optimizer.step#AdamW.step` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 787.5ms |   375 | 2.1ms | 36.2ms | `Optimizer.step#AdamW.step` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |   Mean |    Max | Parent         |
| -----: | ------: | ----: | -----: | -----: | -------------- |
| 100.0% | 773.8ms |    60 | 12.9ms | 31.5ms | `ProfilerStep` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 770.0ms |   375 | 2.1ms | 28.8ms | `Optimizer.step#AdamW.step` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 746.8ms |   125 | 6.0ms | 20.5ms | `ProfilerStep` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |   Mean |    Max | Parent                                                                               |
| -----: | ------: | ----: | -----: | -----: | ------------------------------------------------------------------------------------ |
| 100.0% | 744.4ms |    60 | 12.4ms | 30.8ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |   Mean |    Max | Parent                                          |
| -----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 100.0% | 742.9ms |    60 | 12.4ms | 30.8ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::div`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 722.7ms |   375 | 1.9ms | 33.2ms | `Optimizer.step#AdamW.step` |

##### `aten::fill_`

|     % |    Time | Count |  Mean |    Max | Parent            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 99.3% | 585.9ms |   195 | 3.0ms | 36.6ms | `aten::zero_`     |
|  0.7% |   4.4ms |     5 | 0.9ms |  1.4ms | `aten::sum`       |
| <0.1% |  25.6µs |     5 | 5.1µs | 11.5µs | `aten::ones_like` |

##### `aten::zero_`

|     % |    Time | Count |  Mean |    Max | Parent                             |
| ----: | ------: | ----: | ----: | -----: | ---------------------------------- |
| 92.5% | 544.6ms |   190 | 2.9ms | 36.6ms | `aten::zeros`                      |
|  7.4% |  43.6ms |     5 | 8.7ms | 13.3ms | `aten::nll_loss_backward`          |
|  0.1% |   0.8ms |   125 | 6.3µs | 36.8µs | `aten::native_layer_norm_backward` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `ProfilerStep`

|     % |    Time | Count |   Mean |     Max | Child                                                                                |
| ----: | ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------ |
| 44.5% |  12.72s |   245 | 51.9ms | 723.8ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| 30.6% |   8.74s |     5 |  1.75s |   2.17s | `Optimizer.step#AdamW.step`                                                          |
|  9.9% |   2.84s |   245 | 11.6ms | 131.8ms | `aten::linear`                                                                       |
|  2.7% | 773.8ms |    60 | 12.9ms |  31.5ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |
|  2.6% | 746.8ms |   125 |  6.0ms |  20.5ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0`                      |

##### `aten::mm`

|     % |  Time | Count |  Mean |   Max | Child                |
| ----: | ----: | ----: | ----: | ----: | -------------------- |
| <0.1% | 1.7ms | 1,715 | 1.0µs | 0.4ms | `aten::resolve_conj` |

##### `autograd::engine::evaluate_function: MmBackward0`

|     % |   Time | Count |   Mean |     Max | Child         |
| ----: | -----: | ----: | -----: | ------: | ------------- |
| 99.1% | 12.61s |   245 | 51.5ms | 714.4ms | `MmBackward0` |

##### `MmBackward0`

|     % |   Time | Count |   Mean |     Max | Child      |
| ----: | -----: | ----: | -----: | ------: | ---------- |
| 99.6% | 12.56s |   490 | 25.6ms | 419.8ms | `aten::mm` |
|  0.2% | 21.7ms |   735 | 29.5µs |   2.3ms | `aten::t`  |

##### `Optimizer.step#AdamW.step`

|     % |    Time | Count |  Mean |    Max | Child            |
| ----: | ------: | ----: | ----: | -----: | ---------------- |
| 28.5% |   2.49s |   625 | 4.0ms | 49.1ms | `aten::mul_`     |
| 21.8% |   1.91s |   375 | 5.1ms | 83.7ms | `aten::lerp_`    |
| 10.3% | 896.8ms |   375 | 2.4ms | 44.8ms | `aten::addcdiv_` |
|  9.3% | 813.1ms |   750 | 1.1ms | 40.9ms | `aten::add_`     |
|  9.0% | 787.5ms |   375 | 2.1ms | 36.2ms | `aten::sqrt`     |

##### `aten::linear`

|     % |   Time | Count |   Mean |     Max | Child          |
| ----: | -----: | ----: | -----: | ------: | -------------- |
| 99.5% |  2.82s |   245 | 11.5ms | 131.7ms | `aten::matmul` |
|  0.4% | 10.2ms |   245 | 41.6µs |   2.0ms | `aten::t`      |

##### `aten::matmul`

|     % |  Time | Count |   Mean |     Max | Child                |
| ----: | ----: | ----: | -----: | ------: | -------------------- |
| 98.6% | 2.79s |   245 | 11.4ms | 131.6ms | `aten::mm`           |
|  0.3% | 7.4ms |   245 | 30.2µs |   1.6ms | `aten::_unsafe_view` |
|  0.3% | 7.1ms |   245 | 29.1µs |   1.7ms | `aten::reshape`      |

##### `aten::mul_`

|    % |   Time | Count |   Mean |   Max | Child      |
| ---: | -----: | ----: | -----: | ----: | ---------- |
| 0.8% | 18.9ms |   625 | 30.3µs | 3.0ms | `aten::to` |

##### `aten::add_`

|    % |   Time | Count |   Mean |   Max | Child      |
| ---: | -----: | ----: | -----: | ----: | ---------- |
| 2.4% | 24.2ms |   750 | 32.3µs | 2.4ms | `aten::to` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|     % |    Time | Count |   Mean |    Max | Child                                           |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------------------- |
| 96.2% | 744.4ms |    60 | 12.4ms | 30.8ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|     % |    Time | Count |  Mean |    Max | Child                      |
| ----: | ------: | ----: | ----: | -----: | -------------------------- |
| 64.4% | 480.8ms |   125 | 3.8ms | 13.0ms | `NativeLayerNormBackward0` |
| 25.7% | 192.1ms |   120 | 1.6ms | 11.5ms | `aten::add_`               |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|     % |    Time | Count |   Mean |    Max | Child                                                        |
| ----: | ------: | ----: | -----: | -----: | ------------------------------------------------------------ |
| 99.8% | 742.9ms |    60 | 12.4ms | 30.8ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|     % |    Time | Count |   Mean |    Max | Child             |
| ----: | ------: | ----: | -----: | -----: | ----------------- |
| 53.8% | 399.8ms |   180 |  2.2ms | 10.8ms | `aten::zeros`     |
|  0.5% |   3.7ms |   540 |  6.9µs |  0.4ms | `aten::transpose` |
|  0.3% |   2.2ms |   180 | 12.3µs |  0.6ms | `aten::empty`     |

##### `aten::div`

|    % |   Time | Count |  Mean |   Max | Child      |
| ---: | -----: | ----: | ----: | ----: | ---------- |
| 2.8% | 20.3ms |   375 | 0.1ms | 6.3ms | `aten::to` |

##### `aten::zero_`

|     % |    Time | Count |  Mean |    Max | Child         |
| ----: | ------: | ----: | ----: | -----: | ------------- |
| 99.5% | 585.9ms |   195 | 3.0ms | 36.6ms | `aten::fill_` |

#### Longest instances

Instances of each span with the most time.

##### `ProfilerStep`

|     % |  Time |  Start | Thread                         | Attributes |
| ----: | ----: | -----: | ------------------------------ | ---------- |
| 20.8% | 5.94s |  2.9ms | `python / thread 399 (python)` | `step=10`  |
| 20.5% | 5.87s | 17.26s | `python / thread 399 (python)` | `step=13`  |
| 19.9% | 5.69s | 11.57s | `python / thread 399 (python)` | `step=12`  |
| 19.7% | 5.62s |  5.95s | `python / thread 399 (python)` | `step=11`  |
| 19.1% | 5.47s | 23.13s | `python / thread 399 (python)` | `step=14`  |

##### `aten::mm`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 2.7% | 419.8ms |   7.28s | `python / thread 399 (python)` |
| 2.5% | 387.2ms |  23.79s | `python / thread 399 (python)` |
| 2.5% | 379.2ms | 951.3ms | `python / thread 399 (python)` |
| 2.1% | 329.7ms |  18.48s | `python / thread 399 (python)` |
| 2.0% | 301.4ms |  18.81s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: MmBackward0`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 5.7% | 723.8ms |   6.98s | `python / thread 399 (python)` |
| 5.4% | 686.1ms | 650.1ms | `python / thread 399 (python)` |
| 5.3% | 669.0ms |  23.79s | `python / thread 399 (python)` |
| 5.0% | 633.4ms |  18.48s | `python / thread 399 (python)` |
| 4.5% | 568.5ms |  12.23s | `python / thread 399 (python)` |

##### `MmBackward0`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 5.7% | 714.4ms |   6.98s | `python / thread 399 (python)` |
| 5.4% | 680.5ms | 650.1ms | `python / thread 399 (python)` |
| 5.3% | 666.2ms |  23.79s | `python / thread 399 (python)` |
| 5.0% | 631.4ms |  18.48s | `python / thread 399 (python)` |
| 4.5% | 566.5ms |  12.23s | `python / thread 399 (python)` |

##### `Optimizer.step#AdamW.step`

|     % |  Time |  Start | Thread                         |
| ----: | ----: | -----: | ------------------------------ |
| 24.8% | 2.17s |  3.78s | `python / thread 399 (python)` |
| 21.6% | 1.89s | 15.37s | `python / thread 399 (python)` |
| 20.8% | 1.81s | 26.78s | `python / thread 399 (python)` |
| 17.7% | 1.55s | 10.02s | `python / thread 399 (python)` |
| 15.1% | 1.32s | 21.80s | `python / thread 399 (python)` |

##### `aten::linear`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 4.6% | 131.8ms |  18.25s | `python / thread 399 (python)` |
| 4.3% | 121.3ms |  12.06s | `python / thread 399 (python)` |
| 4.0% | 113.4ms |   6.80s | `python / thread 399 (python)` |
| 2.8% |  80.8ms | 518.1ms | `python / thread 399 (python)` |
| 2.1% |  59.9ms |  23.71s | `python / thread 399 (python)` |

##### `aten::matmul`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 4.7% | 131.7ms |  18.25s | `python / thread 399 (python)` |
| 4.3% | 121.2ms |  12.06s | `python / thread 399 (python)` |
| 4.0% | 113.4ms |   6.80s | `python / thread 399 (python)` |
| 2.9% |  80.8ms | 518.2ms | `python / thread 399 (python)` |
| 2.1% |  59.9ms |  23.71s | `python / thread 399 (python)` |

##### `aten::mul_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 2.0% | 49.1ms | 26.89s | `python / thread 399 (python)` |
| 1.8% | 45.0ms | 10.11s | `python / thread 399 (python)` |
| 1.6% | 40.4ms | 15.46s | `python / thread 399 (python)` |
| 1.6% | 39.9ms | 16.28s | `python / thread 399 (python)` |
| 1.5% | 36.9ms |  3.86s | `python / thread 399 (python)` |

##### `aten::lerp_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.4% | 83.7ms | 26.81s | `python / thread 399 (python)` |
| 3.3% | 63.1ms | 15.40s | `python / thread 399 (python)` |
| 3.1% | 58.7ms | 10.05s | `python / thread 399 (python)` |
| 2.7% | 50.6ms |  3.81s | `python / thread 399 (python)` |
| 2.1% | 40.0ms | 21.83s | `python / thread 399 (python)` |

##### `aten::add_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.1% | 40.9ms | 27.00s | `python / thread 399 (python)` |
| 2.0% | 20.4ms |  3.96s | `python / thread 399 (python)` |
| 1.8% | 18.1ms | 10.21s | `python / thread 399 (python)` |
| 1.7% | 16.8ms | 15.56s | `python / thread 399 (python)` |
| 1.4% | 13.9ms | 21.94s | `python / thread 399 (python)` |

##### `aten::addcdiv_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 5.0% | 44.8ms | 27.04s | `python / thread 399 (python)` |
| 4.6% | 40.9ms |  3.98s | `python / thread 399 (python)` |
| 2.5% | 22.8ms | 10.23s | `python / thread 399 (python)` |
| 2.2% | 19.7ms | 21.95s | `python / thread 399 (python)` |
| 2.2% | 19.5ms | 15.58s | `python / thread 399 (python)` |

##### `aten::sqrt`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.6% | 36.2ms | 17.09s | `python / thread 399 (python)` |
| 3.8% | 29.7ms | 10.18s | `python / thread 399 (python)` |
| 1.8% | 14.3ms | 16.99s | `python / thread 399 (python)` |
| 1.8% | 13.8ms | 22.36s | `python / thread 399 (python)` |
| 1.8% | 13.8ms | 27.18s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.1% | 31.5ms | 26.59s | `python / thread 399 (python)` |
| 4.0% | 31.0ms | 14.58s | `python / thread 399 (python)` |
| 3.3% | 25.8ms |  7.87s | `python / thread 399 (python)` |
| 3.0% | 23.0ms | 26.05s | `python / thread 399 (python)` |
| 2.8% | 21.4ms |  3.26s | `python / thread 399 (python)` |

##### `aten::addcmul_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 3.7% | 28.8ms |  3.89s | `python / thread 399 (python)` |
| 2.5% | 19.4ms | 26.94s | `python / thread 399 (python)` |
| 2.4% | 18.2ms | 15.50s | `python / thread 399 (python)` |
| 2.2% | 17.2ms | 10.16s | `python / thread 399 (python)` |
| 1.8% | 13.9ms | 21.90s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 2.7% | 20.5ms | 24.62s | `python / thread 399 (python)` |
| 2.7% | 20.3ms | 14.22s | `python / thread 399 (python)` |
| 2.7% | 19.9ms | 13.00s | `python / thread 399 (python)` |
| 2.1% | 15.9ms | 20.39s | `python / thread 399 (python)` |
| 2.1% | 15.5ms |  2.00s | `python / thread 399 (python)` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.1% | 30.8ms | 26.59s | `python / thread 399 (python)` |
| 3.9% | 28.9ms | 14.58s | `python / thread 399 (python)` |
| 3.5% | 25.7ms |  7.87s | `python / thread 399 (python)` |
| 3.1% | 22.7ms | 26.05s | `python / thread 399 (python)` |
| 2.8% | 21.0ms |  1.50s | `python / thread 399 (python)` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.1% | 30.8ms | 26.59s | `python / thread 399 (python)` |
| 3.9% | 28.9ms | 14.58s | `python / thread 399 (python)` |
| 3.4% | 25.6ms |  7.87s | `python / thread 399 (python)` |
| 3.1% | 22.7ms | 26.05s | `python / thread 399 (python)` |
| 2.8% | 20.9ms |  1.50s | `python / thread 399 (python)` |

##### `aten::div`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.6% | 33.2ms | 15.53s | `python / thread 399 (python)` |
| 4.1% | 30.0ms |  3.93s | `python / thread 399 (python)` |
| 3.2% | 23.4ms | 26.97s | `python / thread 399 (python)` |
| 3.0% | 21.6ms |  4.24s | `python / thread 399 (python)` |
| 1.8% | 12.9ms | 21.93s | `python / thread 399 (python)` |

##### `aten::fill_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.2% | 36.6ms |  9.90s | `python / thread 399 (python)` |
| 5.7% | 33.5ms |  3.68s | `python / thread 399 (python)` |
| 5.5% | 32.2ms | 15.26s | `python / thread 399 (python)` |
| 4.6% | 26.9ms | 26.68s | `python / thread 399 (python)` |
| 3.7% | 21.6ms | 21.74s | `python / thread 399 (python)` |

##### `aten::zero_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.2% | 36.6ms |  9.90s | `python / thread 399 (python)` |
| 5.7% | 33.5ms |  3.68s | `python / thread 399 (python)` |
| 5.5% | 32.2ms | 15.26s | `python / thread 399 (python)` |
| 4.6% | 26.9ms | 26.68s | `python / thread 399 (python)` |
| 3.7% | 21.6ms | 21.74s | `python / thread 399 (python)` |

### Count

Thread spans with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|    % | Count | Span                                                                   |
| ---: | ----: | ---------------------------------------------------------------------- |
| 8.7% | 2,865 | `aten::as_strided`                                                     |
| 7.9% | 2,605 | `aten::transpose`                                                      |
| 5.5% | 1,815 | `aten::empty_strided`                                                  |
| 5.4% | 1,755 | `aten::to`                                                             |
| 5.3% | 1,750 | `aten::_to_copy`                                                       |
| 5.3% | 1,750 | `aten::copy_`                                                          |
| 5.2% | 1,715 | `aten::resolve_conj`                                                   |
| 4.6% | 1,505 | `aten::view`                                                           |
| 4.0% | 1,315 | `aten::empty`                                                          |
| 3.7% | 1,225 | `aten::t`                                                              |
| 3.0% |   985 | `aten::reshape`                                                        |
| 2.7% |   870 | `aten::add_`                                                           |
| 2.2% |   735 | `aten::mm`                                                             |
| 1.9% |   625 | `aten::mul_`                                                           |
| 1.5% |   490 | `autograd::engine::evaluate_function: ViewBackward0`                   |
| 1.5% |   490 | `ViewBackward0`                                                        |
| 1.2% |   380 | `aten::item`                                                           |
| 1.2% |   380 | `aten::_local_scalar_dense`                                            |
| 1.1% |   375 | `autograd::engine::evaluate_function: torch::autograd::AccumulateGrad` |
| 1.1% |   375 | `torch::autograd::AccumulateGrad`                                      |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Other

|     % | Count | Instant                             |
| ----: | ----: | ----------------------------------- |
| 50.0% |     1 | `Iteration Start: PyTorch Profiler` |
| 50.0% |     1 | `Record Window End`                 |

#### Threads

Threads with the largest contribution to each instant's count.

##### `Iteration Start: PyTorch Profiler`

|      % | Count | Thread                  |
| -----: | ----: | ----------------------- |
| 100.0% |     1 | `(unnamed) / (unnamed)` |

##### `Record Window End`

|      % | Count | Thread                  |
| -----: | ----: | ----------------------- |
| 100.0% |     1 | `(unnamed) / (unnamed)` |
