# Trace

Recorded 32,792 events over 15.78s.

| Category |     % |   Time |  Count |
| -------- | ----: | -----: | -----: |
| Script   | 99.1% | 15.63s | 32,790 |
| Other    |  0.0% |    0ms |      2 |

## Threads

Threads with the most time in spans.

|     % |   Time |  Count | Thread                         |
| ----: | -----: | -----: | ------------------------------ |
| 99.1% | 15.63s | 32,790 | `python / thread 399 (python)` |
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
| 68.9% |  10.87s |   735 | 14.8ms | 409.0ms | `aten::mm`                                                   |
|  3.6% | 567.8ms |   870 |  0.7ms |  29.6ms | `aten::add_`                                                 |
|  3.0% | 473.9ms |   625 |  0.8ms |  16.5ms | `aten::mul_`                                                 |
|  2.7% | 428.1ms |   375 |  1.1ms |  17.2ms | `aten::lerp_`                                                |
|  2.3% | 358.9ms |   125 |  2.9ms |  17.7ms | `aten::native_layer_norm_backward`                           |
|  1.8% | 277.5ms |   375 |  0.7ms |  12.7ms | `aten::sqrt`                                                 |
|  1.7% | 275.5ms |   375 |  0.7ms |  13.4ms | `aten::addcmul_`                                             |
|  1.7% | 274.8ms |   375 |  0.7ms |  11.9ms | `aten::addcdiv_`                                             |
|  1.5% | 241.5ms |    60 |  4.0ms |  14.8ms | `aten::gelu_backward`                                        |
|  1.5% | 230.8ms |   130 |  1.8ms |  22.3ms | `aten::add`                                                  |
|  1.4% | 215.7ms |   375 |  0.6ms |   6.5ms | `aten::div`                                                  |
|  1.3% | 207.4ms |   205 |  1.0ms |  11.5ms | `aten::fill_`                                                |
|  1.2% | 183.8ms |    60 |  3.1ms |  10.6ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |
|  1.0% | 159.0ms |    60 |  2.6ms |  10.5ms | `aten::_scaled_dot_product_flash_attention_for_cpu`          |
|  0.9% | 138.0ms |   125 |  1.1ms |  11.6ms | `aten::native_layer_norm`                                    |
|  0.9% | 137.4ms |    60 |  2.3ms |  15.4ms | `aten::cat`                                                  |
|  0.8% | 122.8ms |     5 | 24.6ms |  32.0ms | `Optimizer.step#AdamW.step`                                  |
|  0.6% |  87.3ms |    60 |  1.5ms |   9.6ms | `aten::gelu`                                                 |
|  0.5% |  79.2ms |     5 | 15.8ms |  18.4ms | `ProfilerStep`                                               |
|  0.3% |  41.0ms |   245 |  0.2ms |   2.1ms | `autograd::engine::evaluate_function: MmBackward0`           |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `aten::mm`

|     % |  Time | Count |   Mean |     Max | Parent         |
| ----: | ----: | ----: | -----: | ------: | -------------- |
| 84.1% | 9.14s |   490 | 18.7ms | 409.0ms | `MmBackward0`  |
| 15.9% | 1.72s |   245 |  7.0ms |  56.9ms | `aten::matmul` |

##### `aten::add_`

|     % |    Time | Count |  Mean |    Max | Parent                                                          |
| ----: | ------: | ----: | ----: | -----: | --------------------------------------------------------------- |
| 75.9% | 431.0ms |   750 | 0.6ms | 29.6ms | `Optimizer.step#AdamW.step`                                     |
| 24.1% | 136.8ms |   120 | 1.1ms | 19.2ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `aten::mul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 473.9ms |   625 | 0.8ms | 16.5ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 428.1ms |   375 | 1.1ms | 17.2ms | `Optimizer.step#AdamW.step` |

##### `aten::native_layer_norm_backward`

|      % |    Time | Count |  Mean |    Max | Parent                     |
| -----: | ------: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 358.9ms |   125 | 2.9ms | 17.7ms | `NativeLayerNormBackward0` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 277.5ms |   375 | 0.7ms | 12.7ms | `Optimizer.step#AdamW.step` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 275.5ms |   375 | 0.7ms | 13.4ms | `Optimizer.step#AdamW.step` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 274.8ms |   375 | 0.7ms | 11.9ms | `Optimizer.step#AdamW.step` |

##### `aten::gelu_backward`

|      % |    Time | Count |  Mean |    Max | Parent          |
| -----: | ------: | ----: | ----: | -----: | --------------- |
| 100.0% | 241.5ms |    60 | 4.0ms | 14.8ms | `GeluBackward0` |

##### `aten::add`

|     % |    Time | Count |   Mean |    Max | Parent                                                    |
| ----: | ------: | ----: | -----: | -----: | --------------------------------------------------------- |
| 63.9% | 147.6ms |   125 |  1.2ms | 12.2ms | `ProfilerStep`                                            |
| 36.1% |  83.2ms |     5 | 16.6ms | 22.3ms | `autograd::engine::evaluate_function: EmbeddingBackward0` |

##### `aten::div`

|      % |    Time | Count |  Mean |   Max | Parent                      |
| -----: | ------: | ----: | ----: | ----: | --------------------------- |
| 100.0% | 215.7ms |   375 | 0.6ms | 6.5ms | `Optimizer.step#AdamW.step` |

##### `aten::fill_`

|     % |    Time | Count |  Mean |    Max | Parent            |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 95.8% | 198.7ms |   195 | 1.0ms | 11.5ms | `aten::zero_`     |
|  4.2% |   8.8ms |     5 | 1.8ms |  7.2ms | `aten::sum`       |
| <0.1% |   8.4µs |     5 | 1.7µs |  1.8µs | `aten::ones_like` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |  Mean |    Max | Parent                                          |
| -----: | ------: | ----: | ----: | -----: | ----------------------------------------------- |
| 100.0% | 183.8ms |    60 | 3.1ms | 10.6ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu`

|      % |    Time | Count |  Mean |    Max | Parent                               |
| -----: | ------: | ----: | ----: | -----: | ------------------------------------ |
| 100.0% | 159.0ms |    60 | 2.6ms | 10.5ms | `aten::scaled_dot_product_attention` |

##### `aten::native_layer_norm`

|      % |    Time | Count |  Mean |    Max | Parent             |
| -----: | ------: | ----: | ----: | -----: | ------------------ |
| 100.0% | 138.0ms |   125 | 1.1ms | 11.6ms | `aten::layer_norm` |

##### `aten::cat`

|      % |    Time | Count |  Mean |    Max | Parent           |
| -----: | ------: | ----: | ----: | -----: | ---------------- |
| 100.0% | 137.4ms |    60 | 2.3ms | 15.4ms | `SplitBackward0` |

##### `Optimizer.step#AdamW.step`

|      % |    Time | Count |   Mean |    Max | Parent         |
| -----: | ------: | ----: | -----: | -----: | -------------- |
| 100.0% | 122.8ms |     5 | 24.6ms | 32.0ms | `ProfilerStep` |

##### `aten::gelu`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 87.3ms |    60 | 1.5ms | 9.6ms | `ProfilerStep` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |   Time | Count |  Mean |   Max | Parent         |
| -----: | -----: | ----: | ----: | ----: | -------------- |
| 100.0% | 41.0ms |   245 | 0.2ms | 2.1ms | `ProfilerStep` |

### Total time

Thread spans with the most time, including child spans.

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |    Time | Count |    Mean |     Max | Span                                                                                 |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------------------------ |
| 99.1% |  15.63s |     5 |   3.13s |   3.41s | `ProfilerStep`                                                                       |
| 68.9% |  10.87s |   735 |  14.8ms | 409.0ms | `aten::mm`                                                                           |
| 58.4% |   9.22s |   245 |  37.6ms | 680.9ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| 58.2% |   9.17s |   245 |  37.4ms | 680.1ms | `MmBackward0`                                                                        |
| 16.0% |   2.53s |     5 | 506.2ms | 980.0ms | `Optimizer.step#AdamW.step`                                                          |
| 11.0% |   1.74s |   245 |   7.1ms |  57.0ms | `aten::linear`                                                                       |
| 11.0% |   1.74s |   245 |   7.1ms |  56.9ms | `aten::matmul`                                                                       |
|  3.7% | 580.4ms |   870 |   0.7ms |  29.6ms | `aten::add_`                                                                         |
|  3.3% | 520.6ms |   125 |   4.2ms |  26.1ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0`                      |
|  3.1% | 482.9ms |   625 |   0.8ms |  16.6ms | `aten::mul_`                                                                         |
|  2.7% | 428.1ms |   375 |   1.1ms |  17.2ms | `aten::lerp_`                                                                        |
|  2.3% | 363.2ms |   125 |   2.9ms |  17.7ms | `NativeLayerNormBackward0`                                                           |
|  2.3% | 361.4ms |   125 |   2.9ms |  17.7ms | `aten::native_layer_norm_backward`                                                   |
|  2.2% | 352.8ms |    60 |   5.9ms |  21.0ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |
|  2.2% | 344.3ms |    60 |   5.7ms |  20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0`                                      |
|  2.2% | 343.7ms |    60 |   5.7ms |  20.9ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward`                         |
|  1.8% | 277.5ms |   375 |   0.7ms |  12.7ms | `aten::sqrt`                                                                         |
|  1.7% | 275.5ms |   375 |   0.7ms |  13.4ms | `aten::addcmul_`                                                                     |
|  1.7% | 274.8ms |   375 |   0.7ms |  11.9ms | `aten::addcdiv_`                                                                     |
|  1.6% | 249.6ms |    60 |   4.2ms |  15.3ms | `autograd::engine::evaluate_function: GeluBackward0`                                 |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `ProfilerStep`

|     % |  Time | Count |  Mean |   Max | Attribute | Value |
| ----: | ----: | ----: | ----: | ----: | --------- | ----- |
| 21.8% | 3.41s |     1 | 3.41s | 3.41s | `step`    | `10`  |
| 21.7% | 3.40s |     1 | 3.40s | 3.40s | `step`    | `13`  |
| 20.2% | 3.16s |     1 | 3.16s | 3.16s | `step`    | `14`  |
| 19.6% | 3.07s |     1 | 3.07s | 3.07s | `step`    | `12`  |
| 16.6% | 2.59s |     1 | 2.59s | 2.59s | `step`    | `11`  |

#### Threads

Threads with the largest contribution to each span's total time.

##### `ProfilerStep`

|      % |   Time | Count |  Mean |   Max | Thread                         |
| -----: | -----: | ----: | ----: | ----: | ------------------------------ |
| 100.0% | 15.63s |     5 | 3.13s | 3.41s | `python / thread 399 (python)` |

##### `aten::mm`

|      % |   Time | Count |   Mean |     Max | Thread                         |
| -----: | -----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 10.87s |   735 | 14.8ms | 409.0ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |  Time | Count |   Mean |     Max | Thread                         |
| -----: | ----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 9.22s |   245 | 37.6ms | 680.9ms | `python / thread 399 (python)` |

##### `MmBackward0`

|      % |  Time | Count |   Mean |     Max | Thread                         |
| -----: | ----: | ----: | -----: | ------: | ------------------------------ |
| 100.0% | 9.17s |   245 | 37.4ms | 680.1ms | `python / thread 399 (python)` |

##### `Optimizer.step#AdamW.step`

|      % |  Time | Count |    Mean |     Max | Thread                         |
| -----: | ----: | ----: | ------: | ------: | ------------------------------ |
| 100.0% | 2.53s |     5 | 506.2ms | 980.0ms | `python / thread 399 (python)` |

##### `aten::linear`

|      % |  Time | Count |  Mean |    Max | Thread                         |
| -----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 1.74s |   245 | 7.1ms | 57.0ms | `python / thread 399 (python)` |

##### `aten::matmul`

|      % |  Time | Count |  Mean |    Max | Thread                         |
| -----: | ----: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 1.74s |   245 | 7.1ms | 56.9ms | `python / thread 399 (python)` |

##### `aten::add_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 580.4ms |   870 | 0.7ms | 29.6ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 520.6ms |   125 | 4.2ms | 26.1ms | `python / thread 399 (python)` |

##### `aten::mul_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 482.9ms |   625 | 0.8ms | 16.6ms | `python / thread 399 (python)` |

##### `aten::lerp_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 428.1ms |   375 | 1.1ms | 17.2ms | `python / thread 399 (python)` |

##### `NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 363.2ms |   125 | 2.9ms | 17.7ms | `python / thread 399 (python)` |

##### `aten::native_layer_norm_backward`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 361.4ms |   125 | 2.9ms | 17.7ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 352.8ms |    60 | 5.9ms | 21.0ms | `python / thread 399 (python)` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 344.3ms |    60 | 5.7ms | 20.9ms | `python / thread 399 (python)` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 343.7ms |    60 | 5.7ms | 20.9ms | `python / thread 399 (python)` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 277.5ms |   375 | 0.7ms | 12.7ms | `python / thread 399 (python)` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 275.5ms |   375 | 0.7ms | 13.4ms | `python / thread 399 (python)` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 274.8ms |   375 | 0.7ms | 11.9ms | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: GeluBackward0`

|      % |    Time | Count |  Mean |    Max | Thread                         |
| -----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 100.0% | 249.6ms |    60 | 4.2ms | 15.3ms | `python / thread 399 (python)` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `aten::mm`

|     % |  Time | Count |   Mean |     Max | Parent         |
| ----: | ----: | ----: | -----: | ------: | -------------- |
| 84.1% | 9.14s |   490 | 18.7ms | 409.0ms | `MmBackward0`  |
| 15.9% | 1.72s |   245 |  7.0ms |  56.9ms | `aten::matmul` |

##### `autograd::engine::evaluate_function: MmBackward0`

|      % |  Time | Count |   Mean |     Max | Parent         |
| -----: | ----: | ----: | -----: | ------: | -------------- |
| 100.0% | 9.22s |   245 | 37.6ms | 680.9ms | `ProfilerStep` |

##### `MmBackward0`

|      % |  Time | Count |   Mean |     Max | Parent                                             |
| -----: | ----: | ----: | -----: | ------: | -------------------------------------------------- |
| 100.0% | 9.17s |   245 | 37.4ms | 680.1ms | `autograd::engine::evaluate_function: MmBackward0` |

##### `Optimizer.step#AdamW.step`

|      % |  Time | Count |    Mean |     Max | Parent         |
| -----: | ----: | ----: | ------: | ------: | -------------- |
| 100.0% | 2.53s |     5 | 506.2ms | 980.0ms | `ProfilerStep` |

##### `aten::linear`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 1.74s |   245 | 7.1ms | 57.0ms | `ProfilerStep` |

##### `aten::matmul`

|      % |  Time | Count |  Mean |    Max | Parent         |
| -----: | ----: | ----: | ----: | -----: | -------------- |
| 100.0% | 1.74s |   245 | 7.1ms | 56.9ms | `aten::linear` |

##### `aten::add_`

|     % |    Time | Count |  Mean |    Max | Parent                                                          |
| ----: | ------: | ----: | ----: | -----: | --------------------------------------------------------------- |
| 76.4% | 443.6ms |   750 | 0.6ms | 29.6ms | `Optimizer.step#AdamW.step`                                     |
| 23.6% | 136.8ms |   120 | 1.1ms | 19.2ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 520.6ms |   125 | 4.2ms | 26.1ms | `ProfilerStep` |

##### `aten::mul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 482.9ms |   625 | 0.8ms | 16.6ms | `Optimizer.step#AdamW.step` |

##### `aten::lerp_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 428.1ms |   375 | 1.1ms | 17.2ms | `Optimizer.step#AdamW.step` |

##### `NativeLayerNormBackward0`

|      % |    Time | Count |  Mean |    Max | Parent                                                          |
| -----: | ------: | ----: | ----: | -----: | --------------------------------------------------------------- |
| 100.0% | 363.2ms |   125 | 2.9ms | 17.7ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0` |

##### `aten::native_layer_norm_backward`

|      % |    Time | Count |  Mean |    Max | Parent                     |
| -----: | ------: | ----: | ----: | -----: | -------------------------- |
| 100.0% | 361.4ms |   125 | 2.9ms | 17.7ms | `NativeLayerNormBackward0` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 352.8ms |    60 | 5.9ms | 21.0ms | `ProfilerStep` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|      % |    Time | Count |  Mean |    Max | Parent                                                                               |
| -----: | ------: | ----: | ----: | -----: | ------------------------------------------------------------------------------------ |
| 100.0% | 344.3ms |    60 | 5.7ms | 20.9ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|      % |    Time | Count |  Mean |    Max | Parent                                          |
| -----: | ------: | ----: | ----: | -----: | ----------------------------------------------- |
| 100.0% | 343.7ms |    60 | 5.7ms | 20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::sqrt`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 277.5ms |   375 | 0.7ms | 12.7ms | `Optimizer.step#AdamW.step` |

##### `aten::addcmul_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 275.5ms |   375 | 0.7ms | 13.4ms | `Optimizer.step#AdamW.step` |

##### `aten::addcdiv_`

|      % |    Time | Count |  Mean |    Max | Parent                      |
| -----: | ------: | ----: | ----: | -----: | --------------------------- |
| 100.0% | 274.8ms |   375 | 0.7ms | 11.9ms | `Optimizer.step#AdamW.step` |

##### `autograd::engine::evaluate_function: GeluBackward0`

|      % |    Time | Count |  Mean |    Max | Parent         |
| -----: | ------: | ----: | ----: | -----: | -------------- |
| 100.0% | 249.6ms |    60 | 4.2ms | 15.3ms | `ProfilerStep` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `ProfilerStep`

|     % |    Time | Count |    Mean |     Max | Child                                                                                |
| ----: | ------: | ----: | ------: | ------: | ------------------------------------------------------------------------------------ |
| 59.0% |   9.22s |   245 |  37.6ms | 680.9ms | `autograd::engine::evaluate_function: MmBackward0`                                   |
| 16.2% |   2.53s |     5 | 506.2ms | 980.0ms | `Optimizer.step#AdamW.step`                                                          |
| 11.2% |   1.74s |   245 |   7.1ms |  57.0ms | `aten::linear`                                                                       |
|  3.3% | 520.6ms |   125 |   4.2ms |  26.1ms | `autograd::engine::evaluate_function: NativeLayerNormBackward0`                      |
|  2.3% | 352.8ms |    60 |   5.9ms |  21.0ms | `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0` |

##### `aten::mm`

|     % |  Time | Count |  Mean |    Max | Child                |
| ----: | ----: | ----: | ----: | -----: | -------------------- |
| <0.1% | 0.8ms | 1,715 | 0.4µs | 38.7µs | `aten::resolve_conj` |

##### `autograd::engine::evaluate_function: MmBackward0`

|     % |  Time | Count |   Mean |     Max | Child         |
| ----: | ----: | ----: | -----: | ------: | ------------- |
| 99.6% | 9.17s |   245 | 37.4ms | 680.1ms | `MmBackward0` |

##### `MmBackward0`

|     % |   Time | Count |   Mean |     Max | Child      |
| ----: | -----: | ----: | -----: | ------: | ---------- |
| 99.7% |  9.14s |   490 | 18.7ms | 409.0ms | `aten::mm` |
|  0.1% | 12.8ms |   735 | 17.4µs |   1.4ms | `aten::t`  |

##### `Optimizer.step#AdamW.step`

|     % |    Time | Count |  Mean |    Max | Child            |
| ----: | ------: | ----: | ----: | -----: | ---------------- |
| 19.1% | 482.9ms |   625 | 0.8ms | 16.6ms | `aten::mul_`     |
| 17.5% | 443.6ms |   750 | 0.6ms | 29.6ms | `aten::add_`     |
| 16.9% | 428.1ms |   375 | 1.1ms | 17.2ms | `aten::lerp_`    |
| 11.0% | 277.5ms |   375 | 0.7ms | 12.7ms | `aten::sqrt`     |
| 10.9% | 275.5ms |   375 | 0.7ms | 13.4ms | `aten::addcmul_` |

##### `aten::linear`

|     % |  Time | Count |   Mean |    Max | Child          |
| ----: | ----: | ----: | -----: | -----: | -------------- |
| 99.7% | 1.74s |   245 |  7.1ms | 56.9ms | `aten::matmul` |
|  0.2% | 4.1ms |   245 | 16.6µs |  0.1ms | `aten::t`      |

##### `aten::matmul`

|     % |  Time | Count |   Mean |    Max | Child                |
| ----: | ----: | ----: | -----: | -----: | -------------------- |
| 99.2% | 1.72s |   245 |  7.0ms | 56.9ms | `aten::mm`           |
|  0.2% | 3.2ms |   245 | 13.0µs |  0.1ms | `aten::_unsafe_view` |
|  0.1% | 1.7ms |   245 |  7.1µs |  0.2ms | `aten::reshape`      |

##### `aten::add_`

|    % |   Time | Count |   Mean |   Max | Child      |
| ---: | -----: | ----: | -----: | ----: | ---------- |
| 2.2% | 12.6ms |   750 | 16.7µs | 0.7ms | `aten::to` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|     % |    Time | Count |  Mean |    Max | Child                      |
| ----: | ------: | ----: | ----: | -----: | -------------------------- |
| 69.8% | 363.2ms |   125 | 2.9ms | 17.7ms | `NativeLayerNormBackward0` |
| 26.3% | 136.8ms |   120 | 1.1ms | 19.2ms | `aten::add_`               |

##### `aten::mul_`

|    % |  Time | Count |   Mean |   Max | Child      |
| ---: | ----: | ----: | -----: | ----: | ---------- |
| 1.9% | 9.0ms |   625 | 14.4µs | 0.6ms | `aten::to` |

##### `NativeLayerNormBackward0`

|     % |    Time | Count |  Mean |    Max | Child                              |
| ----: | ------: | ----: | ----: | -----: | ---------------------------------- |
| 99.5% | 361.4ms |   125 | 2.9ms | 17.7ms | `aten::native_layer_norm_backward` |

##### `aten::native_layer_norm_backward`

|    % |  Time | Count |  Mean |    Max | Child           |
| ---: | ----: | ----: | ----: | -----: | --------------- |
| 0.5% | 1.9ms |   375 | 5.0µs | 33.6µs | `aten::empty`   |
| 0.1% | 0.3ms |   125 | 2.8µs |  5.0µs | `aten::resize_` |
| 0.1% | 0.2ms |   125 | 1.9µs |  5.5µs | `aten::zero_`   |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|     % |    Time | Count |  Mean |    Max | Child                                           |
| ----: | ------: | ----: | ----: | -----: | ----------------------------------------------- |
| 97.6% | 344.3ms |    60 | 5.7ms | 20.9ms | `ScaledDotProductFlashAttentionForCpuBackward0` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|     % |    Time | Count |  Mean |    Max | Child                                                        |
| ----: | ------: | ----: | ----: | -----: | ------------------------------------------------------------ |
| 99.8% | 343.7ms |    60 | 5.7ms | 20.9ms | `aten::_scaled_dot_product_flash_attention_for_cpu_backward` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|     % |    Time | Count |  Mean |    Max | Child             |
| ----: | ------: | ----: | ----: | -----: | ----------------- |
| 45.9% | 157.7ms |   180 | 0.9ms |  8.2ms | `aten::zeros`     |
|  0.5% |   1.7ms |   540 | 3.2µs |  0.1ms | `aten::transpose` |
|  0.1% |   0.4ms |   180 | 2.3µs | 16.9µs | `aten::empty`     |

##### `autograd::engine::evaluate_function: GeluBackward0`

|     % |    Time | Count |  Mean |    Max | Child           |
| ----: | ------: | ----: | ----: | -----: | --------------- |
| 97.0% | 242.2ms |    60 | 4.0ms | 14.8ms | `GeluBackward0` |

#### Longest instances

Instances of each span with the most time.

##### `ProfilerStep`

|     % |  Time |  Start | Thread                         | Attributes |
| ----: | ----: | -----: | ------------------------------ | ---------- |
| 21.8% | 3.41s |  0.4ms | `python / thread 399 (python)` | `step=10`  |
| 21.7% | 3.40s |  9.07s | `python / thread 399 (python)` | `step=13`  |
| 20.2% | 3.16s | 12.46s | `python / thread 399 (python)` | `step=14`  |
| 19.6% | 3.07s |  6.00s | `python / thread 399 (python)` | `step=12`  |
| 16.6% | 2.59s |  3.41s | `python / thread 399 (python)` | `step=11`  |

##### `aten::mm`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 3.8% | 409.0ms | 919.1ms | `python / thread 399 (python)` |
| 2.5% | 270.9ms | 648.1ms | `python / thread 399 (python)` |
| 2.4% | 263.4ms |  10.13s | `python / thread 399 (python)` |
| 2.4% | 259.1ms |  13.04s | `python / thread 399 (python)` |
| 2.3% | 254.0ms |  12.79s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: MmBackward0`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 7.4% | 680.9ms | 648.1ms | `python / thread 399 (python)` |
| 5.6% | 514.1ms |  12.79s | `python / thread 399 (python)` |
| 5.4% | 499.2ms |   9.90s | `python / thread 399 (python)` |
| 5.0% | 457.4ms |   3.75s | `python / thread 399 (python)` |
| 5.0% | 456.6ms |   6.28s | `python / thread 399 (python)` |

##### `MmBackward0`

|    % |    Time |   Start | Thread                         |
| ---: | ------: | ------: | ------------------------------ |
| 7.4% | 680.1ms | 648.1ms | `python / thread 399 (python)` |
| 5.6% | 513.1ms |  12.79s | `python / thread 399 (python)` |
| 5.4% | 498.5ms |   9.90s | `python / thread 399 (python)` |
| 5.0% | 456.7ms |   3.75s | `python / thread 399 (python)` |
| 5.0% | 455.7ms |   6.28s | `python / thread 399 (python)` |

##### `Optimizer.step#AdamW.step`

|     % |    Time |  Start | Thread                         |
| ----: | ------: | -----: | ------------------------------ |
| 38.7% | 980.0ms |  8.09s | `python / thread 399 (python)` |
| 21.5% | 543.1ms | 11.92s | `python / thread 399 (python)` |
| 17.6% | 445.6ms | 15.18s | `python / thread 399 (python)` |
| 11.6% | 292.8ms |  3.12s | `python / thread 399 (python)` |
| 10.6% | 269.5ms |  5.73s | `python / thread 399 (python)` |

##### `aten::linear`

|    % |   Time |   Start | Thread                         |
| ---: | -----: | ------: | ------------------------------ |
| 3.3% | 57.0ms | 577.9ms | `python / thread 399 (python)` |
| 3.1% | 53.3ms |  12.71s | `python / thread 399 (python)` |
| 2.9% | 51.3ms |   6.21s | `python / thread 399 (python)` |
| 2.4% | 41.5ms |   3.69s | `python / thread 399 (python)` |
| 2.2% | 38.3ms |   9.84s | `python / thread 399 (python)` |

##### `aten::matmul`

|    % |   Time |   Start | Thread                         |
| ---: | -----: | ------: | ------------------------------ |
| 3.3% | 56.9ms | 577.9ms | `python / thread 399 (python)` |
| 3.1% | 53.3ms |  12.71s | `python / thread 399 (python)` |
| 3.0% | 51.3ms |   6.21s | `python / thread 399 (python)` |
| 2.4% | 41.4ms |   3.69s | `python / thread 399 (python)` |
| 2.2% | 38.3ms |   9.84s | `python / thread 399 (python)` |

##### `aten::add_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 5.1% | 29.6ms | 11.96s | `python / thread 399 (python)` |
| 3.7% | 21.4ms | 15.23s | `python / thread 399 (python)` |
| 3.6% | 20.8ms |  8.12s | `python / thread 399 (python)` |
| 3.3% | 19.2ms |  3.00s | `python / thread 399 (python)` |
| 3.1% | 17.8ms |  5.76s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: NativeLayerNormBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 5.0% | 26.1ms |  2.99s | `python / thread 399 (python)` |
| 3.4% | 17.8ms |  1.33s | `python / thread 399 (python)` |
| 3.2% | 16.7ms |  1.52s | `python / thread 399 (python)` |
| 2.9% | 15.3ms | 13.53s | `python / thread 399 (python)` |
| 2.9% | 15.1ms | 13.84s | `python / thread 399 (python)` |

##### `aten::mul_`

|    % |   Time | Start | Thread                         |
| ---: | -----: | ----: | ------------------------------ |
| 3.4% | 16.6ms | 8.93s | `python / thread 399 (python)` |
| 2.8% | 13.4ms | 8.30s | `python / thread 399 (python)` |
| 2.4% | 11.8ms | 8.41s | `python / thread 399 (python)` |
| 1.7% |  8.4ms | 8.32s | `python / thread 399 (python)` |
| 1.7% |  8.2ms | 8.28s | `python / thread 399 (python)` |

##### `aten::lerp_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.0% | 17.2ms | 15.19s | `python / thread 399 (python)` |
| 3.6% | 15.5ms |  5.73s | `python / thread 399 (python)` |
| 3.2% | 13.5ms |  3.12s | `python / thread 399 (python)` |
| 3.1% | 13.2ms |  8.09s | `python / thread 399 (python)` |
| 3.1% | 13.1ms | 11.92s | `python / thread 399 (python)` |

##### `NativeLayerNormBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.9% | 17.7ms |  1.33s | `python / thread 399 (python)` |
| 3.9% | 14.2ms | 13.53s | `python / thread 399 (python)` |
| 3.8% | 13.6ms |  1.96s | `python / thread 399 (python)` |
| 3.7% | 13.3ms | 13.84s | `python / thread 399 (python)` |
| 3.4% | 12.4ms |  5.20s | `python / thread 399 (python)` |

##### `aten::native_layer_norm_backward`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.9% | 17.7ms |  1.33s | `python / thread 399 (python)` |
| 3.9% | 14.2ms | 13.53s | `python / thread 399 (python)` |
| 3.8% | 13.6ms |  1.96s | `python / thread 399 (python)` |
| 3.7% | 13.3ms | 13.84s | `python / thread 399 (python)` |
| 3.4% | 12.4ms |  5.20s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: ScaledDotProductFlashAttentionForCpuBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.0% | 21.0ms |  3.04s | `python / thread 399 (python)` |
| 5.1% | 17.9ms | 15.08s | `python / thread 399 (python)` |
| 4.8% | 16.9ms | 14.63s | `python / thread 399 (python)` |
| 4.3% | 15.1ms |  1.46s | `python / thread 399 (python)` |
| 4.3% | 15.1ms | 13.56s | `python / thread 399 (python)` |

##### `ScaledDotProductFlashAttentionForCpuBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.1% | 20.9ms |  3.04s | `python / thread 399 (python)` |
| 5.1% | 17.6ms | 15.08s | `python / thread 399 (python)` |
| 4.9% | 16.8ms | 14.63s | `python / thread 399 (python)` |
| 4.4% | 15.0ms |  1.46s | `python / thread 399 (python)` |
| 4.4% | 15.0ms | 13.56s | `python / thread 399 (python)` |

##### `aten::_scaled_dot_product_flash_attention_for_cpu_backward`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.1% | 20.9ms |  3.04s | `python / thread 399 (python)` |
| 5.1% | 17.5ms | 15.08s | `python / thread 399 (python)` |
| 4.9% | 16.8ms | 14.63s | `python / thread 399 (python)` |
| 4.4% | 15.0ms |  1.46s | `python / thread 399 (python)` |
| 4.4% | 15.0ms | 13.56s | `python / thread 399 (python)` |

##### `aten::sqrt`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.6% | 12.7ms |  8.44s | `python / thread 399 (python)` |
| 4.4% | 12.1ms | 11.95s | `python / thread 399 (python)` |
| 3.4% |  9.5ms |  8.58s | `python / thread 399 (python)` |
| 3.3% |  9.1ms |  9.00s | `python / thread 399 (python)` |
| 3.2% |  8.9ms | 12.31s | `python / thread 399 (python)` |

##### `aten::addcmul_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.9% | 13.4ms | 12.27s | `python / thread 399 (python)` |
| 4.7% | 12.9ms |  8.57s | `python / thread 399 (python)` |
| 3.2% |  8.7ms | 15.21s | `python / thread 399 (python)` |
| 2.9% |  8.0ms |  9.03s | `python / thread 399 (python)` |
| 2.8% |  7.8ms | 15.43s | `python / thread 399 (python)` |

##### `aten::addcdiv_`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 4.3% | 11.9ms | 15.26s | `python / thread 399 (python)` |
| 3.2% |  8.7ms | 11.99s | `python / thread 399 (python)` |
| 3.1% |  8.5ms |  5.78s | `python / thread 399 (python)` |
| 2.8% |  7.7ms |  8.92s | `python / thread 399 (python)` |
| 2.6% |  7.1ms | 12.10s | `python / thread 399 (python)` |

##### `autograd::engine::evaluate_function: GeluBackward0`

|    % |   Time |  Start | Thread                         |
| ---: | -----: | -----: | ------------------------------ |
| 6.1% | 15.3ms |  1.58s | `python / thread 399 (python)` |
| 5.3% | 13.1ms | 14.81s | `python / thread 399 (python)` |
| 4.8% | 11.9ms |  2.33s | `python / thread 399 (python)` |
| 4.4% | 11.0ms | 11.80s | `python / thread 399 (python)` |
| 3.6% |  9.1ms | 13.90s | `python / thread 399 (python)` |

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
